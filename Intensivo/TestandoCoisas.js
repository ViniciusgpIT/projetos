const searchParams = new URLSearchParams("key1=value1&key2=value2");

for (const [key, value] of searchParams.entries()) {
    console.log(`${key} , ${value}`);
}

searchParams.setItem()