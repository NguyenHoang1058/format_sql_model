const fs = require('fs')
const path = require('path')

const inputDir = './input_file_path'
const outputFile = 'dataset.jsonl'

function createUnformattedSql(formattedSql){
    return formattedSql
        .replace(/\n/g, ' ')       // Xóa xuống dòng
        .replace(/\s+/g, ' ')      // Gom khoảng trắng
        .toLowerCase()             // Ép chữ thường
        .replace(/,\s+/g, ',');    // Xóa khoảng trắng sau dấu phẩy
}

const files = fs.readdirSync(inputDir).filter(file => file.endsWith('.sql')); // Chỉ đọc file .sql
const stream = fs.createReadStream(outputFile, {encoding: 'utf8'});

let totalPairs = 0;
console.log(`Đang xử lý ${files.length} file SQL...`);

files.forEach(file => {
    const filePath = path.join(inputDir, file);
    const rawSql = fs.readFileSync(filePath, 'utf8');

    const queries = rawSql.split(';')
        .map(q => q.trim())
        .filter(q => q.length > 20);
    
    queries.forEach(formattedSql => {
        const finalOutput = formattedSql + ';';
        const unformattedInput = createUnformattedSql(finalOutput);

        const dataRow = {
            input: unformattedInput,
            outpu: finalOutput
        };

        stream.write(JSON.stringify(dataRow, null, 0) + '\n');
        totalPairs++;
    });
});

stream.end()
console.log(`Đã tạo ${totalPairs} cặp dữ liệu trong ${outputFile}`);