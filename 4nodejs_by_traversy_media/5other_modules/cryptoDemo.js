import crypto from 'crypto';

// createHash()
const hash = crypto.createHash('sha256');
hash.update('pasword1234');
console.log(hash.digest('hex'));

// randomBytes()
crypto.randomBytes(16, (err, buf) => {
    if(err){throw new err;}
    console.log(buf.toString('hex'));
});


// CreateCipheriv & createDecipheriv
const algorithm = 'aes-256-cbc';
const key = crypto.randomBytes(32);
const iv = crypto.randomBytes(16);


const cipher = crypto.createCipheriv(algorithm, key, iv);
let encrypted = cipher.update('Hello, this is a secret messeage', 'utf8', 'hex');
console.log(encrypted);
encrypted += cipher.final('hex');
console.log(encrypted);

const decipher = crypto.createDecipheriv(algorithm, key, iv);
let decrypted = decipher.update(encrypted, 'hex', 'utf8');
console.log(decrypted);
decrypted += decipher.final('utf8');
console.log(decrypted);