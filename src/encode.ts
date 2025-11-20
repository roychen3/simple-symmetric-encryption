#!/usr/bin/env node

import * as fs from 'node:fs';
import * as path from 'node:path';
import { glob } from 'glob';
import CryptoJS from 'crypto-js';
import dotenv from 'dotenv';

// 載入 .env 設定
dotenv.config();

function encodeFiles() {
    try {
        // 從 .env 讀取金鑰(16碼)
        const key = process.env.ENCRYPTION_KEY;
        if (!key) {
            throw new Error('ENCRYPTION_KEY not found in .env');
        }

        // 從 .env 讀取要加密的位置
        const directoryPath = process.env.ENCRYPTION_PATH;
        if (!directoryPath) {
            throw new Error('ENCRYPTION_PATH not found in .env');
        }

        // 讀取要加密的檔案
        const pattern = path.join(directoryPath, 'want encode file', '*.txt').split(path.sep).join('/');
        const readPaths = glob.sync(pattern);

        const chunk = 3;
        const secretKey = key;

        for (const readPath of readPaths) {
            const fileName = path.basename(readPath, '.txt');
            const fileContent = fs.readFileSync(readPath, 'utf-8');

            const exportPath = path.join(directoryPath, 'export file', `${fileName} - encoded.txt`);

            // 清空或建立輸出檔案
            if (fs.existsSync(exportPath)) {
                fs.unlinkSync(exportPath);
            }

            // 開始加密
            for (let i = 0; i < fileContent.length; i += chunk) {
                const readString = fileContent.substring(i, i + chunk);

                if (!readString) {
                    break;
                }

                // 將中文轉碼
                const quoteStr = encodeURIComponent(readString);

                // AES 加密 (ECB 模式)
                const paddedStr = quoteStr.padEnd(32, ' ');
                const encrypted = CryptoJS.AES.encrypt(
                    CryptoJS.enc.Utf8.parse(paddedStr),
                    CryptoJS.enc.Utf8.parse(secretKey),
                    {
                        mode: CryptoJS.mode.ECB,
                        padding: CryptoJS.pad.NoPadding
                    }
                );

                const encoded = encrypted.ciphertext.toString(CryptoJS.enc.Base64);

                // 寫入檔案
                fs.appendFileSync(exportPath, encoded);
            }

            console.log('加密完成');
        }
    } catch (ex) {
        console.log('加密失敗');
        console.log('錯誤訊息:\n' + ex);
    }
}

encodeFiles();