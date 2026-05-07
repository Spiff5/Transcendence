import { exec } from 'child_process';
import * as path from 'path';

export function getRecommendations(userId: string): Promise<any> {
    const scriptPath = path.join('algo/recommender/main.py');
    return new Promise((resolve, reject) => {
        exec(`python3 ${scriptPath} ${userId}`, (error, stdout, stderr) => {
            console.log('=== RECOMMENDER DEBUG ===');
            console.log('Script path:', scriptPath);
            console.log('stdout:', stdout);
            console.log('stderr:', stderr);
            console.log('error:', error);
            console.log('========================');
            if (error) return reject(new Error(stderr || error.message));
            try {
               resolve(JSON.parse(stdout));
            } catch (e) {
                reject(new Error(`Invalid JSON from Python: ${stdout}`));
            }
        });
    });
}