# Simple Symmetric Encryption

A symmetric encryption/decryption tool based on the AES algorithm, developed with TypeScript, supporting batch processing of text files.

## 📋 Table of Contents

- [Features](#features)
- [Technical Architecture](#technical-architecture)
- [System Requirements](#system-requirements)
- [Installation](#installation)
- [Configuration](#configuration)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [Encryption Principles](#encryption-principles)
- [Important Notes](#important-notes)

## ✨ Features

- ✅ **AES Encryption**: Uses AES (Advanced Encryption Standard) algorithm for encryption
- ✅ **Batch Processing**: Automatically processes all `.txt` files in specified directories
- ✅ **Chinese Character Support**: Full support for encrypting and decrypting Chinese characters
- ✅ **Simple Operation**: Execute encryption/decryption through npm scripts
- ✅ **Environment Variable Management**: Manage keys and path settings using `.env` file

## 🏗️ Technical Architecture

### Core Technologies
- **TypeScript**: Provides type-safe development environment
- **Node.js**: Runtime environment
- **CryptoJS**: Encryption algorithm implementation
- **ECB Mode**: AES encryption mode (Electronic Codebook)

### Main Dependencies
```json
{
  "crypto-js": "^4.2.0",      // Encryption algorithm
  "dotenv": "^17.2.3",        // Environment variable management
  "glob": "^13.0.0",          // File path matching
  "tsx": "^4.20.6"            // TypeScript executor
}
```

## 💻 System Requirements

- Node.js 16.x or higher
- npm or yarn package manager
- Supported OS: Windows, macOS, Linux

## 📦 Installation

### 1. Clone the Project
```bash
git clone <repository-url>
cd simple-symmetric-encryption
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Copy `.env.example` and rename it to `.env`:
```bash
cp .env.example .env
```

## ⚙️ Configuration

### Environment Variable Settings (.env)

Edit the `.env` file and configure the following parameters:

```env
# Root directory path for encryption files
ENCRYPTION_PATH=your_path/encryption

# 16-character encryption key (must be exactly 16 characters)
ENCRYPTION_KEY=your16charkey123
```

⚠️ **Important Reminders**:
- `ENCRYPTION_KEY` must be exactly **16 characters**
- Please keep your key secure; loss will result in inability to decrypt files
- It's recommended to use complex and hard-to-guess key combinations

### Directory Structure Setup

Under the directory specified by `ENCRYPTION_PATH`, create the following folders:

```
encryption/
├── want encode file/    # Place original files to be encrypted
├── want decode file/    # Place encrypted files to be decrypted
└── export file/         # Output encrypted/decrypted result files
```

Commands to create directories:
```bash
mkdir -p encryption/want\ encode\ file
mkdir -p encryption/want\ decode\ file
mkdir -p encryption/export\ file
```

## 🚀 Usage

### Encrypting Files

1. Place `.txt` files to be encrypted in the `want encode file/` directory
2. Execute the encryption command:
```bash
npm run encode
```
3. Encrypted files will be saved in the `export file/` directory with filename format: `original_filename - encoded.txt`

### Decrypting Files

1. Place `.txt` files to be decrypted in the `want decode file/` directory
2. Execute the decryption command:
```bash
npm run decode
```
3. Decrypted files will be saved in the `export file/` directory with filename format: `original_filename - decoded.txt`

### Example Workflow

```bash
# 1. Encrypt files
echo "Hello World 你好世界" > encryption/want\ encode\ file/test.txt
npm run encode
# Result: encryption/export file/test - encoded.txt

# 2. Decrypt files
cp encryption/export\ file/test\ -\ encoded.txt encryption/want\ decode\ file/test.txt
npm run decode
# Result: encryption/export file/test - decoded.txt
```

## 📂 Project Structure

```
simple-symmetric-encryption/
├── src/
│   ├── encode.ts           # Encryption program main logic
│   └── decode.ts           # Decryption program main logic
├── encryption/             # Encryption work directory
│   ├── want encode file/   # Files to be encrypted
│   ├── want decode file/   # Files to be decrypted
│   └── export file/        # Output files
├── package.json            # Project configuration file
├── tsconfig.json           # TypeScript configuration file
├── .env.example            # Environment variable example
├── .env                    # Environment variable settings (must be created manually)
└── README.md               # Documentation
```

## 🔐 Encryption Principles

### Encryption Process (encode.ts)

1. **Read Configuration**: Read key (`ENCRYPTION_KEY`) and path (`ENCRYPTION_PATH`) from `.env`
2. **File Scanning**: Use glob pattern to match `want encode file/*.txt`
3. **Chunking**: Process file content in chunks of 3 characters
4. **Character Encoding**: Use `encodeURIComponent` to handle Chinese characters
5. **Padding**: Pad strings to 32 characters (space padding)
6. **AES Encryption**: Encrypt using AES-ECB mode
7. **Base64 Encoding**: Convert encrypted result to Base64 format
8. **Write to File**: Write encrypted content to output file

### Decryption Process (decode.ts)

1. **Read Configuration**: Read key and path from `.env`
2. **File Scanning**: Scan `want decode file/*.txt`
3. **Chunking**: Read in chunks of 44 characters (corresponding to encrypted Base64 length)
4. **AES Decryption**: Decrypt using the same key
5. **Remove Padding**: Remove space padding
6. **Character Decoding**: Use `decodeURIComponent` to restore Chinese characters
7. **Write to File**: Save decrypted content

### Technical Details

| Item | Encryption | Decryption |
|------|------|------|
| Chunk Size | 3 characters | 44 characters (Base64) |
| Padding Length | 32 characters | - |
| Encryption Mode | AES-ECB | AES-ECB |
| Encoding Method | Base64 | Base64 decode |

## ⚠️ Important Notes

### Security Considerations
- ⚠️ **ECB Mode Limitation**: This project uses ECB mode, where identical plaintext produces identical ciphertext, not suitable for encrypting large or sensitive data
- 🔒 **Key Management**: `.env` file contains sensitive information, do not upload to version control systems
- 📁 **File Backup**: Backup original files before encryption to avoid data loss due to key loss

### Usage Limitations
- Only supports `.txt` text files
- Key length is fixed at 16 characters
- File paths should use forward slashes `/` or backslashes `\` (depending on operating system)

### Error Handling
The program includes basic error handling mechanisms:
- Throws error when key does not exist
- Throws error when path does not exist
- Displays error message when encryption/decryption fails

### Suggested Improvements
For higher security, consider:
- Using CBC or GCM mode instead of ECB
- Adding Initialization Vector (IV) to improve security
- Implementing Key Derivation Function (KDF)
- Adding Message Authentication Code (MAC) to ensure data integrity
