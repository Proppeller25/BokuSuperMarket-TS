interface ProductEmailProps {
    productName: string;
    userName: string;
    productPrice: number;
    productImage?: string;
    productDescription?: string;
}

const generateProductCreationEmail = ({
    productName,
    userName,
    productPrice,
    productImage,
    productDescription
}: ProductEmailProps): string => {
    return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>New Product Created - Boku Super Market</title>
        <style>
            * {
                margin: 0;
                padding: 0;
                box-sizing: border-box;
            }
            body {
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                line-height: 1.6;
                color: #333;
                background-color: #f4f4f4;
            }
            .email-container {
                max-width: 600px;
                margin: 20px auto;
                background-color: #ffffff;
                border-radius: 8px;
                box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
                overflow: hidden;
            }
            .email-header {
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: #ffffff;
                padding: 40px 20px;
                text-align: center;
            }
            .email-header h1 {
                font-size: 28px;
                margin-bottom: 5px;
                font-weight: 600;
            }
            .email-header p {
                font-size: 14px;
                opacity: 0.9;
            }
            .email-content {
                padding: 40px 30px;
            }
            .greeting {
                font-size: 16px;
                color: #333;
                margin-bottom: 20px;
            }
            .product-notification {
                background-color: #f8f9ff;
                border-left: 4px solid #667eea;
                padding: 20px;
                margin: 30px 0;
                border-radius: 4px;
            }
            .product-notification h2 {
                color: #667eea;
                font-size: 18px;
                margin-bottom: 15px;
            }
            .product-info {
                display: flex;
                gap: 20px;
                flex-wrap: wrap;
                align-items: flex-start;
            }
            .product-image {
                flex-shrink: 0;
            }
            .product-image img {
                width: 120px;
                height: 120px;
                object-fit: cover;
                border-radius: 6px;
                border: 1px solid #e0e0e0;
            }
            .product-details {
                flex: 1;
                min-width: 200px;
            }
            .product-name {
                font-size: 18px;
                font-weight: 600;
                color: #333;
                margin-bottom: 10px;
            }
            .product-description {
                font-size: 14px;
                color: #666;
                margin-bottom: 12px;
                line-height: 1.5;
            }
            .product-price {
                font-size: 20px;
                color: #667eea;
                font-weight: 600;
            }
            .creator-info {
                background-color: #f8f9ff;
                padding: 15px;
                border-radius: 4px;
                margin: 20px 0;
                font-size: 14px;
                color: #555;
            }
            .creator-info strong {
                color: #333;
            }
            .action-section {
                text-align: center;
                margin: 30px 0;
            }
            .cta-button {
                display: inline-block;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: #ffffff;
                padding: 12px 30px;
                border-radius: 4px;
                text-decoration: none;
                font-weight: 600;
                font-size: 14px;
                transition: opacity 0.3s;
            }
            .cta-button:hover {
                opacity: 0.9;
            }
            .divider {
                height: 1px;
                background-color: #e0e0e0;
                margin: 30px 0;
            }
            .email-footer {
                background-color: #f8f9fa;
                padding: 20px 30px;
                text-align: center;
                border-top: 1px solid #e0e0e0;
                font-size: 12px;
                color: #999;
            }
            .footer-link {
                color: #667eea;
                text-decoration: none;
            }
            .footer-link:hover {
                text-decoration: underline;
            }
            @media (max-width: 600px) {
                .email-container {
                    margin: 0;
                    border-radius: 0;
                }
                .email-header {
                    padding: 30px 15px;
                }
                .email-header h1 {
                    font-size: 22px;
                }
                .email-content {
                    padding: 20px 15px;
                }
                .product-info {
                    flex-direction: column;
                    align-items: center;
                    text-align: center;
                }
                .product-image img {
                    width: 150px;
                    height: 150px;
                }
            }
        </style>
    </head>
    <body>
        <div class="email-container">
            <!-- Header -->
            <div class="email-header">
                <h1>🎉 New Product Added!</h1>
                <p>Boku Super Market</p>
            </div>

            <!-- Content -->
            <div class="email-content">
                <div class="greeting">
                    Hello Admin,
                </div>

                <p>A new product has been successfully created in your store.</p>

                <!-- Product Details -->
                <div class="product-notification">
                    <h2>Product Details</h2>
                    <div class="product-info">
                        ${productImage ? `
                        <div class="product-image">
                            <img src="${productImage}" alt="${productName}">
                        </div>
                        ` : ''}
                        <div class="product-details">
                            <div class="product-name">${productName}</div>
                            ${productDescription ? `<div class="product-description">${productDescription}</div>` : ''}
                            <div class="product-price">💲 ${productPrice.toFixed(2)}</div>
                        </div>
                    </div>
                </div>

                <!-- Creator Info -->
                <div class="creator-info">
                    <strong>Created by:</strong> ${userName}
                </div>

                <p style="color: #666; font-size: 14px; margin-top: 20px;">
                    This product is now available in your store and visible to customers. 
                    You can manage this product from your admin dashboard.
                </p>

                <!-- CTA Button -->
                <div class="action-section">
                    <a href="https://yourstore.com/admin/products" class="cta-button">View in Dashboard</a>
                </div>

                <div class="divider"></div>

                <p style="font-size: 12px; color: #999;">
                    If you did not create this product or have any questions, please contact your administrator.
                </p>
            </div>

            <!-- Footer -->
            <div class="email-footer">
                <p style="margin-bottom: 10px;">
                    © 2026 Boku Super Market. All rights reserved.
                </p>
                <p>
                    <a href="https://yourstore.com" class="footer-link">Visit Store</a> | 
                    <a href="https://yourstore.com/contact" class="footer-link">Contact Us</a> | 
                    <a href="https://yourstore.com/privacy" class="footer-link">Privacy Policy</a>
                </p>
            </div>
        </div>
    </body>
    </html>
    `;
};

module.exports = generateProductCreationEmail
