const path = require('path');
const ExcelJS = require('exceljs');
const fs = require('fs');

// Ruta al archivo Excel
const excelPath = path.join(__dirname, '..', 'Mesa Tecnica GCI.Taller 1 (2).xlsx');

// Función para mapear columnas del Excel a los campos del modelo
const mapColumns = {
  'Cuidado Integral de la Salud en la Red de Prestación de Servicios de Salud - Cundinamarca Te Cuida': 'nombre',
  'Meses': 'meses',
  'Días': 'dias',
  'TipoDoc': 'tipoDoc',
  'Nombre completo': 'nombres',
  'Cédula de Ciudadanía': 'tipoDoc',
  'Cédula de Extranjería': 'tipoDoc',
  'Tarjeta de Identidad': 'tipoDoc',
  'Pasaporte': 'tipoDoc',
  'Nombre': 'nombres',
  'Cargo': 'cargo',
  'Institución': 'institucion',
  'Dependencia': 'dependencia',
  'Teléfono': 'telefono',
  'Correo': 'correo',
  'Observaciones': 'observaciones'
};

// Función para leer la primera hoja (Índice) y obtener mapeo de columnas
async function readExcelHeader() {
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile(excelPath);
  
  // Obtener la primera hoja (Índice)
  const firstSheet = workbook.worksheets[0];
  const headers = firstSheet.getRow(1).values;
  
  // Crear mapeo de columnas
  const columnMap = {};
  headers.forEach((header, index) => {
    if (header && mapColumns[header]) {
      columnMap[index + 1] = mapColumns[header];
    }
  });
  
  return columnMap;
}

// Función para importar datos de la hoja de participantes
async function importarParticipantes() {
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile(excelPath);
  
  // Suponiendo que los datos están en la hoja "Identificación" (segunda hoja)
  const identificationSheet = workbook.worksheets[1];
  const rows = identificationSheet.getRows(2, identificationSheet.rowCount); // Saltar encabezado
  
  const participants = [];
  
  rows.forEach(row => {
    const rowData = {};
    const headers = identificationSheet.getRow(1).values;
    
    // Obtener valores de la fila
    headers.forEach((header, index) => {
      const value = row.getCell(index + 1).text;
      if (mapColumns[index + 1]) {
        rowData[mapColumns[index + 1]] = value;
      }
    });
    
    if (Object.keys(rowData).length > 0) {
      participants.push(rowData);
    }
  });
  
  // Guardar en localStorage (simulando)
  if (participants.length > 0) {
    localStorage.setItem('mesa_tecnica_participantes', JSON.stringify(participants));
    console.log(`✅ Importados ${participants.length} participantes desde Excel`);
  } else {
    console.log('⚠️ No se encontraron datos en la hoja de identificación');
  }
}

async function main() {
  console.log('Iniciando importación de Excel...');
  try {
    await importarParticipantes();
    console.log('✅ Importación completada');
  } catch (error) {
    console.error('❌ Error durante la importación:', error.message);
  }
}

main();