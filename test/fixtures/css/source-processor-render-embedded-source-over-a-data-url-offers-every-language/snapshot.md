## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] function[8,12|8,11] string[12,52|13,51] right-parenthesis[52,53] semicolon[53,54] delim[54,55] ident[55,58] left-curly-bracket[58,59] ident[59,69] colon[69,70] function[70,74|70,73] string[74,119|75,118] right-parenthesis[119,120] right-curly-bracket[120,121] delim[121,122] ident[122,126] left-curly-bracket[126,127] ident[127,137] colon[137,138] function[138,142|138,141] string[142,173|143,172] right-parenthesis[173,174] right-curly-bracket[174,175] delim[175,176] ident[176,180] left-curly-bracket[180,181] ident[181,191] colon[191,192] function[192,196|192,195] string[196,232|197,231] right-parenthesis[232,233] right-curly-bracket[233,234] delim[234,235] ident[235,237] left-curly-bracket[237,238] ident[238,248] colon[248,249] function[249,253|249,252] string[253,288|254,287] right-parenthesis[288,289] right-curly-bracket[289,290] end=290
```

## parses: tree

```
Stylesheet[0,290]
  rules[0]: AtRule[0,53] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Function[8,53] name="url" name[8,11]
      value: String[12,52] value="data:text/css,.inner {  color : red  }" value[13,51]
  rules[1]: QualifiedRule[54,121] block[58,121]
    prelude[0]: Delim[54,55] value="."
    prelude[1]: Ident[55,58] value="svg"
    declarations: Declaration[59,120] name="background" name[59,69] value[70,120]
      value: Function[70,120] name="url" name[70,73]
        value: String[74,119] value="data:image/svg+xml,<svg>   <rect/>   </svg>" value[75,118]
  rules[2]: QualifiedRule[121,175] block[126,175]
    prelude[0]: Delim[121,122] value="."
    prelude[1]: Ident[122,126] value="html"
    declarations: Declaration[127,174] name="background" name[127,137] value[138,174]
      value: Function[138,174] name="url" name[138,141]
        value: String[142,173] value="data:text/html,<p>   x   </p>" value[143,172]
  rules[3]: QualifiedRule[175,234] block[180,234]
    prelude[0]: Delim[175,176] value="."
    prelude[1]: Ident[176,180] value="json"
    declarations: Declaration[181,233] name="background" name[181,191] value[192,233]
      value: Function[192,233] name="url" name[192,195]
        value: String[196,232] value="data:application/json,{ \"a\" :  1 }" value[197,231]
  rules[4]: QualifiedRule[234,290] block[237,290]
    prelude[0]: Delim[234,235] value="."
    prelude[1]: Ident[235,237] value="js"
    declarations: Declaration[238,289] name="background" name[238,248] value[249,289]
      value: Function[249,289] name="url" name[249,252]
        value: String[253,288] value="data:text/javascript,var  a  =  1" value[254,287]
```

## prints {"mode":"beautify"}: code

```
@import url("data:text/css,.inner {  color : red  }");
.svg {
  background: url("data:image/svg+xml,<svg>   <rect/>   </svg>");
}
.html {
  background: url("data:text/html,<p>   x   </p>");
}
.json {
  background: url('data:application/json,{ "a" :  1 }');
}
.js {
  background: url("data:text/javascript,var  a  =  1");
}

```

## prints {"mode":"minify"}: code

```
@import url("data:text/css,.inner {  color : red  }");.svg{background:url("data:image/svg+xml,<svg>   <rect/>   </svg>")}.html{background:url("data:text/html,<p>   x   </p>")}.json{background:url('data:application/json,{ "a" :  1 }')}.js{background:url("data:text/javascript,var  a  =  1")}
```

## prints {"mode":"copy"}: code

```
@import url("data:text/css,.inner {  color : red  }");.svg{background:url("data:image/svg+xml,<svg>   <rect/>   </svg>")}.html{background:url("data:text/html,<p>   x   </p>")}.json{background:url('data:application/json,{ "a" :  1 }')}.js{background:url("data:text/javascript,var  a  =  1")}
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
@import url("data:text/css,.inner {  color : red  }");.svg{background:url("data:image/svg+xml,<svg>   <rect/>   </svg>")}.html{background:url("data:text/html,<p>   x   </p>")}.json{background:url('data:application/json,{ "a" :  1 }')}.js{background:url("data:text/javascript,var  a  =  1")}
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
css:".inner {  color : red  }" svg:"<svg>   <rect/>   </svg>" html:"<p>   x   </p>" json:"{ \"a\" :  1 }" javascript:"var  a  =  1"
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"css":"/*css*/","svg":"/*svg*/","html":"/*html*/","json":"/*json*/","javascript":"/*javascript*/"}}}: code

```
@import url(data:text/css,/*css*/);.svg{background:url(data:image/svg+xml,/*svg*/)}.html{background:url(data:text/html,/*html*/)}.json{background:url(data:application/json,/*json*/)}.js{background:url(data:text/javascript,/*javascript*/)}
```
