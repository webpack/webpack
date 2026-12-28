function render(text){const head=text.slice(0);const tail=2;function get(){return head}console.log(get());return `${head}${tail}`}console.log(render("1"));
