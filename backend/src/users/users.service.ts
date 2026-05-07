import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import {
    findAllUsers,
    findUserById,
    findAvatarById,
    findAllAvatars,
    createUser,
    createNewAvatar,
    updateUser,
    deleteUser,
    findUserByEmail,
    userStatus,
    save2FACode,
    verify2FACode,
    delete2FACodes,
    setAvatar as setAvatarRepo,
    searchUsersByUsername,

} from '../database/repositories/user_repository.js';
import { EmailService } from './utils/email.service';
import { AuthService } from '../auth/auth.service';
import bcrypt from 'bcryptjs';

@Injectable()
export class UsersService {
    constructor(private readonly emailService: EmailService,
    private readonly authService: AuthService
    ) {}
    // --- Trouver tous les utilisateurs ---
    findAll() {
        return findAllUsers();
    }

    // --- Trouver tous les avatars ---
    async findAllAvatars() {
        return findAllAvatars();
    }

    // --- Trouver un utilisateurs avec username ---
    async searchUsers(username: string) {
        return await searchUsersByUsername(username);
    }
    // --- Trouver un avatar ---
    async findAvatarById(id: string) {
        const avatar = await findAvatarById(Number(id));
        if (!avatar) throw new NotFoundException('Avatar not found');

        return avatar;
    }

    // --- Ajouter un nouvel avatar dans le tableau des avatars
    async createAvatar(payload: {name: string, url: string, is_default: boolean}) {
            return createNewAvatar(
                payload.name,
                payload.url,
                false
            );
        }

    // --- Trouver un profil utilisateur ---
    async findOne(id: string) {
        const user = await findUserById(Number(id));
        if (!user) throw new NotFoundException('User not found');
        return user;
    }

    // --- Creer un profil utilisateur ---
    async create(payload: { username: string; email: string; password: string, genre_preference: string, author_preference: string}) {
        const user = await findUserByEmail(payload.email);
        if (user) throw new NotFoundException('User already exists');

        const password_hash = await bcrypt.hash(payload.password, 10);

        return createUser(
            payload.username,
            payload.email,
            password_hash,
            payload.genre_preference,
            payload.author_preference
        );
    }

    // --- Modifier un profil utilisateur --- //
    async update(
        id: string,
        payload: { username?: string; email?: string; date_of_birth?: string; avatar_id?: number },
    ) {
        if (Object.keys(payload).length === 0) throw new BadRequestException("No fields provided for update");

        const updated = await updateUser(Number(id), payload);
        if (!updated) throw new NotFoundException('User not found');
        return updated;
    }

    // --- Supprimer un profil utilisateur ---
    async delete(id: string) {
        const deleted = await deleteUser(Number(id));
        if (!deleted) throw new NotFoundException('User not found');
        return { message: 'User deleted succesfully', deleted };
    }

    // --- Trouver un profil utilisateur avec l'email---
    async findByEmail(email: string) {
        const user = await findUserByEmail(email);
        if (!user) throw new NotFoundException('User not found');
        return user;
    }

    // --- Modifier le status d'un utilisateur (online/offline) ---
    async setStatus(id: string, is_on_line: boolean) {
        const updated = await userStatus(Number(id), is_on_line);
        if (!updated) throw new NotFoundException('User not found');
        return updated;
    }

    // --- modifier l'avatar d'un utilisateur ---
    async setAvatar(userId: string, avatarId: number) {
        const user = await findUserById(Number(userId));
        if (!user) throw new NotFoundException('User not found');

        const avatar = await findAvatarById(avatarId);
        if (!avatar) throw new NotFoundException('Avatar not found');

        return setAvatarRepo(Number(userId), avatarId);
    }

    // --- modifier le mot de passe d'un utilisateur ---
    async changePassword(userId: string, oldPassword: string, newPassword: string) {
        const user = await findUserById(Number(userId));
        if (!user) throw new NotFoundException('User not found');

        const isValid = await bcrypt.compare(oldPassword, user.password_hash);
        if (!isValid) throw new BadRequestException('Old password is incorrect');

        const isSamePassword = await bcrypt.compare(newPassword, user.password_hash);
        if (isSamePassword) {
            throw new BadRequestException('New password must be different from the old one');
        }

        const hashedNewPassword = await bcrypt.hash(newPassword, 10);

        const updated = await updateUser(Number(userId), { password_hash: hashedNewPassword });
        if (!updated) throw new BadRequestException('Password could not be updated');

        return { message: 'Password updated successfully' };
    }

    // --- Connecter un utilisateur ---
    async login(email: string, password: string) {
        if (!email || !password) {
            throw new BadRequestException('Email and password are required');
        }

        const user = await findUserByEmail(email);
        if (!user) throw new NotFoundException('User not found');
    
        const isValid = await bcrypt.compare(password, user.password_hash);
        if (!isValid) throw new BadRequestException('Invalid password');
    
        // generate 2FA code
        const code = Math.floor(100000 + Math.random() * 900000).toString();
        const expires = new Date(Date.now() + 5 * 60 * 1000);
    
        await save2FACode(user.id, code, expires);

        try {
            await this.emailService.send2FAEmail(user.email, code);
        } catch (err) {
            throw new BadRequestException("Email sending failed");
        }

        return { message: '2FA required', userId: user.id };
    }

    // --- Verifier le code 2FA ---
    async verify2FA(userId: number, code: string) {
        const result = await verify2FACode(userId, code);
    
        if (!result)
            throw new BadRequestException('Invalid code');
    
        if (new Date(result.expires_at) < new Date())
            throw new BadRequestException('Code expired');
    
        await userStatus(userId, true);
        await delete2FACodes(userId);

        // génèrer le token
        const user = await findUserById(userId);
        const token = await this.authService.generateToken({
            id: user.id,
            role: user.role,
          });

        return {
            message: 'Login successful',
            token
        };
    }

    // --- Deconnecter un utilisateur ---
    async logout(id: string) {
        await userStatus(Number(id), false);
        return { message: 'Logout successful' };
    }
}
