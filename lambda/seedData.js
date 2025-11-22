const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, PutCommand } = require('@aws-sdk/lib-dynamodb');

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

const sampleProducts = [
    {
        product_id: 'PROD001',
        name: 'iPhone 15 Pro',
        category: 'Electronics',
        brand: 'Apple',
        price: 999.99,
        description: 'Latest iPhone with advanced camera system',
        specifications: {
            weight: '187g',
            dimensions: '146.6 x 70.6 x 8.25 mm',
            color: 'Space Black',
            storage: '128GB'
        },
        availability: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
    },
    {
        product_id: 'PROD002',
        name: 'MacBook Air M2',
        category: 'Electronics',
        brand: 'Apple',
        price: 1199.99,
        description: 'Lightweight laptop with M2 chip',
        specifications: {
            weight: '1.24kg',
            dimensions: '30.41 x 21.5 x 1.13 cm',
            color: 'Silver',
            memory: '8GB',
            storage: '256GB SSD'
        },
        availability: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
    },
    {
        product_id: 'PROD003',
        name: 'Galaxy S24 Ultra',
        category: 'Electronics',
        brand: 'Samsung',
        price: 1199.99,
        description: 'Premium Android smartphone with S Pen',
        specifications: {
            weight: '232g',
            dimensions: '162.3 x 79.0 x 8.6 mm',
            color: 'Titanium Gray',
            storage: '256GB'
        },
        availability: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
    },
    {
        product_id: 'PROD004',
        name: 'Classic Cotton T-Shirt',
        category: 'Clothing',
        brand: 'Nike',
        price: 29.99,
        description: 'Comfortable cotton t-shirt for everyday wear',
        specifications: {
            material: '100% Cotton',
            sizes: ['S', 'M', 'L', 'XL'],
            color: 'Navy Blue',
            care: 'Machine wash cold'
        },
        availability: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
    },
    {
        product_id: 'PROD005',
        name: 'Running Shoes',
        category: 'Clothing',
        brand: 'Adidas',
        price: 129.99,
        description: 'Lightweight running shoes with boost technology',
        specifications: {
            material: 'Synthetic mesh',
            sizes: ['7', '8', '9', '10', '11'],
            color: 'Black/White',
            technology: 'Boost midsole'
        },
        availability: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
    },
    {
        product_id: 'PROD006',
        name: 'Office Chair',
        category: 'Furniture',
        brand: 'Herman Miller',
        price: 399.99,
        description: 'Ergonomic office chair with lumbar support',
        specifications: {
            material: 'Mesh and plastic',
            dimensions: '68 x 68 x 104 cm',
            color: 'Black',
            weight_capacity: '136kg',
            adjustable: true
        },
        availability: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
    },
    {
        product_id: 'PROD007',
        name: 'Coffee Maker',
        category: 'Appliances',
        brand: 'Breville',
        price: 199.99,
        description: 'Programmable drip coffee maker with thermal carafe',
        specifications: {
            capacity: '12 cups',
            dimensions: '35 x 20 x 40 cm',
            color: 'Stainless Steel',
            features: ['Programmable', 'Auto shut-off', 'Thermal carafe']
        },
        availability: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
    },
    {
        product_id: 'PROD008',
        name: 'The Great Gatsby',
        category: 'Books',
        brand: 'Scribner',
        price: 14.99,
        description: 'Classic American novel by F. Scott Fitzgerald',
        specifications: {
            pages: 180,
            format: 'Paperback',
            language: 'English',
            isbn: '978-0-7432-7356-5',
            publication_year: 1925
        },
        availability: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
    },
    {
        product_id: 'PROD009',
        name: 'Wireless Headphones',
        category: 'Electronics',
        brand: 'Sony',
        price: 299.99,
        description: 'Noise-canceling wireless headphones',
        specifications: {
            battery_life: '30 hours',
            connectivity: 'Bluetooth 5.0',
            color: 'Black',
            features: ['Active Noise Canceling', 'Quick Charge', 'Touch Controls']
        },
        availability: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
    },
    {
        product_id: 'PROD010',
        name: 'Gaming Mouse',
        category: 'Electronics',
        brand: 'Logitech',
        price: 79.99,
        description: 'High-precision gaming mouse with RGB lighting',
        specifications: {
            dpi: '25600',
            buttons: 11,
            color: 'Black',
            connectivity: 'USB-A',
            features: ['RGB Lighting', 'Programmable Buttons', 'High DPI']
        },
        availability: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
    }
];

exports.handler = async (event) => {
    try {
        console.log('Starting data seeding process...');
        
        for (const product of sampleProducts) {
            const params = {
                TableName: process.env.PRODUCTS_TABLE_NAME,
                Item: product
            };
            
            await docClient.send(new PutCommand(params));
            console.log(`Seeded product: ${product.product_id}`);
        }
        
        console.log('Data seeding completed successfully');
        
        return {
            statusCode: 200,
            body: JSON.stringify({
                message: 'Sample data seeded successfully',
                count: sampleProducts.length
            })
        };
    } catch (error) {
        console.error('Error seeding data:', error);
        return {
            statusCode: 500,
            body: JSON.stringify({
                error: 'Failed to seed data',
                message: error.message
            })
        };
    }
};
