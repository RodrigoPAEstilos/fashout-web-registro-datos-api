CREATE TABLE contacts (
    id SERIAL PRIMARY KEY,
    first_name VARCHAR(80) NOT NULL CHECK (LENGTH(first_name) >= 2),
    last_name VARCHAR(80) NOT NULL CHECK (LENGTH(last_name) >= 2),
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(9) NOT NULL,
    doc_type VARCHAR(50) NOT NULL,
    doc_number VARCHAR(12) NOT NULL CHECK (LENGTH(doc_number) >= 8),
    carrier VARCHAR(100) NOT NULL,
    code VARCHAR(100) NOT NULL,
    categories TEXT[] NOT NULL,
    user_agent VARCHAR(255),
    ip_address VARCHAR(45) NOT NULL,
    browser VARCHAR(100),
    platform VARCHAR(100),
    device VARCHAR(100),
    is_subscribed BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    ubigeo VARCHAR(100),
    otp VARCHAR(100),
);

-- Create indexes for common search fields
CREATE INDEX idx_contacts_doc_number ON contacts(doc_number);
CREATE INDEX idx_contacts_categories ON contacts USING GIN(categories);

-- Create function to update timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger to auto-update timestamp
CREATE TRIGGER update_contacts_updated_at
    BEFORE UPDATE ON contacts
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();
