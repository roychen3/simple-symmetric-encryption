import * as fs from 'node:fs';
import * as path from 'node:path';
import { glob } from 'glob';
import CryptoJS from 'crypto-js';
import dotenv from 'dotenv';

dotenv.config();

function decodeFiles() {
    try {
        // 從 .env 讀取金鑰(16碼)
        const key = process.env.ENCRYPTION_KEY;
        if (!key) {
            throw new Error('ENCRYPTION_KEY not found in .env');
        }

        // 從 .env 讀取要解密的位置
        const directoryPath = process.env.ENCRYPTION_PATH;
        if (!directoryPath) {
            throw new Error('ENCRYPTION_PATH not found in .env');
        }

        // 讀取要解密的檔案
        const pattern = path.join(directoryPath, 'want decode file', '*.txt').split(path.sep).join('/');
        const readPaths = glob.sync(pattern);

        const chunk = 44;
        const secretKey = key;

        for (const readPath of readPaths) {
            const fileName = path.basename(readPath, '.txt');
            const fileContent = fs.readFileSync(readPath, 'utf-8');

            let fileData = '';

            // 開始解密
            for (let i = 0; i < fileContent.length; i += chunk) {
                const readString = fileContent.substring(i, i + chunk);

                if (!readString) {
                    break;
                }

                // Base64 解碼並 AES 解密
                const decrypted = CryptoJS.AES.decrypt(
                    readString,
                    CryptoJS.enc.Utf8.parse(secretKey),
                    {
                        mode: CryptoJS.mode.ECB,
                        padding: CryptoJS.pad.NoPadding
                    }
                );

                const decoded = decrypted.toString(CryptoJS.enc.Utf8).trim();
                fileData += decoded;
            }

            // 將中文轉碼
            const unquoteStr = decodeURIComponent(fileData);

            const exportPath = path.join(directoryPath, 'export file', `${fileName} - decoded.txt`);
            fs.writeFileSync(exportPath, unquoteStr, 'utf-8');

            console.log('解密完成');
        }
    } catch (ex) {
        console.log('解密失敗');
        console.log('錯誤訊息:\n' + ex);
    }
}

decodeFiles();