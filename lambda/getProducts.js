const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, ScanCommand } = require('@aws-sdk/lib-dynamodb');

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

exports.handler = async (event) => {
    try {
        const { category, brand } = event.queryStringParameters || {};
        
        const params = {
            TableName: process.env.PRODUCTS_TABLE_NAME
        };

        if (category || brand) {
            params.FilterExpression = [];
            params.ExpressionAttributeValues = {};
            
            if (category) {
                params.FilterExpression.push('#category = :category');
                params.ExpressionAttributeNames = { ...params.ExpressionAttributeNames, '#category': 'category' };
                params.ExpressionAttributeValues[':category'] = category;
            }
            
            if (brand) {
                params.FilterExpression.push('#brand = :brand');
                params.ExpressionAttributeNames = { ...params.ExpressionAttributeNames, '#brand': 'brand' };
                params.ExpressionAttributeValues[':brand'] = brand;
            }
            
            params.FilterExpression = params.FilterExpression.join(' AND ');
        }

        const result = await docClient.send(new ScanCommand(params));
        
        return {
            statusCode: 200,
            headers: {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Methods': 'GET, OPTIONS',
                'Access-Control-Allow-Headers': 'Content-Type'
            },
            body: JSON.stringify({
                products: result.Items || [],
                count: result.Count || 0
            })
        };
    } catch (error) {
        console.error('Error retrieving products:', error);
        return {
            statusCode: 500,
            headers: {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*'
            },
            body: JSON.stringify({
                error: 'Internal server error',
                message: 'Failed to retrieve products'
            })
        };
    }
};
