function render(text,key){const head=text.slice(0);const tail=key.length;return `prefix:${head}|${tail}:suffix`}console.log(render("1","ab"));
