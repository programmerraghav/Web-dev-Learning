// argv
console.log(process.argv);
console.log(process.argv[1]);

// process.env
console.log(process.env);

// PID
console.log(process.pid);

// cwd()
console.log(process.cwd());;

// title
console.log(process.title);

// memoryUsage()
console.log(process.memoryUsage());

process.on('exit', (code) => {
    console.log(`About to exit with code: ${code}`);
})

// uptime()
console.log(process.uptime());

// exit()
process.exit(0);

console.log('jjjjj');