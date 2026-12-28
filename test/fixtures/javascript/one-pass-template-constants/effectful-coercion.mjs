var seen=[];function render(value,key){const head=value.toString();const tail=key.length;return `${head}${tail}`}console.log(render({toString(){seen.push("convert");return "1"}},"ab"),seen.join());
