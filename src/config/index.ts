export const config = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT || '3012', 10),
  database: { url: process.env.DATABASE_URL || '' },
  cors: { origin: (process.env.CORS_ORIGIN || '').split(',') },
  services: {
    audit: process.env.AUDIT_SERVICE_URL || 'http://localhost:3005',
    ticket: process.env.TICKET_SERVICE_URL || 'http://localhost:3003',
    parametrization: process.env.PARAMETRIZATION_SERVICE_URL || 'http://localhost:3015',
  },
  fiscal: {
    retentionDays: parseInt(process.env.FISCAL_RETENTION_DAYS || '2555', 10),
    pdfTempDir: process.env.PDF_TEMP_DIR || './temp/pdfs',
  },
  printer: { url: process.env.PRINTER_API_URL || '' },
};
