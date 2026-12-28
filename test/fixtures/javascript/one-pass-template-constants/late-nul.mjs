function render(text,key){const head=text.slice(0);const tail=key.length;return `${head}${tail}`}console.log(render("\u0000","ab"));
