# Simple Symmetric Encryption

一個基於 AES 演算法的對稱式加密/解密工具，使用 TypeScript 開發，支援批次處理文字檔案。

## 📋 目錄

- [功能特色](#功能特色)
- [技術架構](#技術架構)
- [系統需求](#系統需求)
- [安裝步驟](#安裝步驟)
- [設定方式](#設定方式)
- [使用方法](#使用方法)
- [專案結構](#專案結構)
- [加密原理](#加密原理)
- [注意事項](#注意事項)

## ✨ 功能特色

- ✅ **AES 加密**: 使用 AES (Advanced Encryption Standard) 演算法進行加密
- ✅ **批次處理**: 自動處理指定目錄下的所有 `.txt` 檔案
- ✅ **中文支援**: 完整支援中文字元的加密與解密
- ✅ **簡易操作**: 透過 npm scripts 即可執行加密/解密操作
- ✅ **環境變數管理**: 使用 `.env` 檔案管理金鑰與路徑設定

## 🏗️ 技術架構

### 核心技術
- **TypeScript**: 提供型別安全的開發環境
- **Node.js**: 執行環境
- **CryptoJS**: 加密演算法實作
- **ECB 模式**: AES 加密模式 (Electronic Codebook)

### 主要依賴套件
```json
{
  "crypto-js": "^4.2.0",      // 加密演算法
  "dotenv": "^17.2.3",        // 環境變數管理
  "glob": "^13.0.0",          // 檔案路徑比對
  "tsx": "^4.20.6"            // TypeScript 執行器
}
```

## 💻 系統需求

- Node.js 16.x 或更高版本
- npm 或 yarn 套件管理工具
- 支援的作業系統: Windows, macOS, Linux

## 📦 安裝步驟

### 1. 複製專案
```bash
git clone <repository-url>
cd simple-symmetric-encryption
```

### 2. 安裝依賴套件
```bash
npm install
```

### 3. 設定環境變數
複製 `.env.example` 並重新命名為 `.env`:
```bash
cp .env.example .env
```

## ⚙️ 設定方式

### 環境變數設定 (.env)

編輯 `.env` 檔案，設定以下參數:

```env
# 加密檔案的根目錄路徑
ENCRYPTION_PATH=your_path/encryption

# 16 字元的加密金鑰 (必須為 16 字元)
ENCRYPTION_KEY=your16charkey123
```

⚠️ **重要提醒**:
- `ENCRYPTION_KEY` 必須為 **16 字元**
- 請妥善保管您的金鑰，遺失將無法解密檔案
- 建議使用複雜且難以猜測的金鑰組合

### 目錄結構設定

在 `ENCRYPTION_PATH` 指定的目錄下，需建立以下資料夾:

```
encryption/
├── want encode file/    # 放置要加密的原始檔案
├── want decode file/    # 放置要解密的加密檔案
└── export file/         # 輸出加密/解密後的結果檔案
```

建立目錄的指令:
```bash
mkdir -p encryption/want\ encode\ file
mkdir -p encryption/want\ decode\ file
mkdir -p encryption/export\ file
```

## 🚀 使用方法

### 加密檔案

1. 將要加密的 `.txt` 檔案放入 `want encode file/` 目錄
2. 執行加密指令:
```bash
npm run encode
```
3. 加密後的檔案會儲存在 `export file/` 目錄，檔名格式為: `原檔名 - encoded.txt`

### 解密檔案

1. 將要解密的 `.txt` 檔案放入 `want decode file/` 目錄
2. 執行解密指令:
```bash
npm run decode
```
3. 解密後的檔案會儲存在 `export file/` 目錄，檔名格式為: `原檔名 - decoded.txt`

### 範例操作流程

```bash
# 1. 加密檔案
echo "Hello World 你好世界" > encryption/want\ encode\ file/test.txt
npm run encode
# 結果: encryption/export file/test - encoded.txt

# 2. 解密檔案
cp encryption/export\ file/test\ -\ encoded.txt encryption/want\ decode\ file/test.txt
npm run decode
# 結果: encryption/export file/test - decoded.txt
```

## 📂 專案結構

```
simple-symmetric-encryption/
├── src/
│   ├── encode.ts           # 加密程式主邏輯
│   └── decode.ts           # 解密程式主邏輯
├── encryption/             # 加密作業目錄
│   ├── want encode file/   # 待加密檔案
│   ├── want decode file/   # 待解密檔案
│   └── export file/        # 輸出檔案
├── package.json            # 專案設定檔
├── tsconfig.json           # TypeScript 設定檔
├── .env.example            # 環境變數範例
├── .env                    # 環境變數設定 (需自行建立)
└── README.md               # 說明文件
```

## 🔐 加密原理

### 加密流程 (encode.ts)

1. **讀取設定**: 從 `.env` 讀取金鑰 (`ENCRYPTION_KEY`) 和路徑 (`ENCRYPTION_PATH`)
2. **檔案掃描**: 使用 glob 模式比對 `want encode file/*.txt`
3. **分塊處理**: 將檔案內容以每 3 字元為單位進行分塊
4. **字元編碼**: 使用 `encodeURIComponent` 處理中文字元
5. **填充補齊**: 將字串填充至 32 字元 (空格填充)
6. **AES 加密**: 使用 AES-ECB 模式加密
7. **Base64 編碼**: 將加密結果轉換為 Base64 格式
8. **寫入檔案**: 將加密內容寫入輸出檔案

### 解密流程 (decode.ts)

1. **讀取設定**: 從 `.env` 讀取金鑰和路徑
2. **檔案掃描**: 掃描 `want decode file/*.txt`
3. **分塊處理**: 以每 44 字元為單位讀取 (對應加密後的 Base64 長度)
4. **AES 解密**: 使用相同金鑰進行解密
5. **移除填充**: 去除空格填充
6. **字元解碼**: 使用 `decodeURIComponent` 還原中文字元
7. **寫入檔案**: 儲存解密後的內容

### 技術細節

| 項目 | 加密 | 解密 |
|------|------|------|
| 分塊大小 | 3 字元 | 44 字元 (Base64) |
| 填充長度 | 32 字元 | - |
| 加密模式 | AES-ECB | AES-ECB |
| 編碼方式 | Base64 | Base64 解碼 |

## ⚠️ 注意事項

### 安全性考量
- ⚠️ **ECB 模式限制**: 此專案使用 ECB 模式，相同的明文會產生相同的密文，不適合加密大型或敏感資料
- 🔒 **金鑰管理**: `.env` 檔案包含敏感資訊，請勿上傳至版本控制系統
- 📁 **檔案備份**: 加密前請備份原始檔案，避免金鑰遺失導致資料無法復原

### 使用限制
- 僅支援 `.txt` 文字檔案
- 金鑰長度固定為 16 字元
- 檔案路徑需使用正斜線 `/` 或反斜線 `\` (依作業系統而定)

### 錯誤處理
程式包含基本的錯誤處理機制:
- 金鑰不存在時會拋出錯誤
- 路徑不存在時會拋出錯誤
- 加密/解密失敗時會顯示錯誤訊息

### 建議改進方向
如需更高的安全性，建議考慮:
- 使用 CBC 或 GCM 模式替代 ECB
- 加入初始向量 (IV) 提升安全性
- 實作金鑰派生函數 (KDF)
- 新增訊息驗證碼 (MAC) 確保資料完整性
