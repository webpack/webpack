## tokenizes: tokens

```
delim[0,1] ident[1,2] colon[2,3] ident[3,8] left-curly-bracket[8,9] ident[9,16] colon[16,17] string[17,27|18,26] right-curly-bracket[27,28] delim[28,29] ident[29,30] left-curly-bracket[30,31] ident[31,38] colon[38,39] string[39,54|40,53] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules[0]: QualifiedRule[0,28] block[8,28]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,8] value="after"
    declarations: Declaration[9,27] name="content" name[9,16] value[17,27]
      value: String[17,27] value="🤃\\" value[18,26]
  rules[1]: QualifiedRule[28,55] block[30,55]
    prelude[0]: Delim[28,29] value="."
    prelude[1]: Ident[29,30] value="b"
    declarations: Declaration[31,54] name="content" name[31,38] value[39,54]
      value: String[39,54] value=".x{color:red}" value[40,53]
```

## prints {"mode":"beautify"}: code

```
.a:after {
  content: "\1F903\\";
}
.b {
  content: ".x{color:red}";
}

```

## prints {"mode":"minify"}: code

```
.a:after{content:"\1F903\\"}.b{content:".x{color:red}"}
```

## prints {"mode":"copy"}: code

```
.a:after{content:"\1F903\\"}.b{content:".x{color:red}"}
```

## prints {"print":"cssMinify","minimizer":{"asset":"a.css"}}: code

```
@charset "UTF-8";.a:after{content:"🤃\\"}.b{content:".x{color:red}"}
── map
{"version":3,"file":"a.css","sources":["a.css"],"sourcesContent":[".a:after{content:\"\\1F903\\\\\"}.b{content:\".x{color:red}\"}"],"names":[],"mappings":"iBAAA,wBAA4B"}
```

## prints {"print":"cssMinify","minimizer":{"asset":"a.style"}}: code

```
@charset "UTF-8";.a:after{content:"🤃\\"}.b{content:".x{color:red}"}
── map
{"version":3,"file":"a.style","sources":["a.style"],"sourcesContent":[".a:after{content:\"\\1F903\\\\\"}.b{content:\".x{color:red}\"}"],"names":[],"mappings":"iBAAA,wBAA4B"}
```

## prints {"print":"cssMinify","as":"embedded-stylesheet","minimizer":{"asset":"index.html"}}: code

```
.a:after{content:"\1F903\\"}.b{content:".x{color:red}"}
── map
{"version":3,"file":"index.html","sources":["index.html"],"sourcesContent":[".a:after{content:\"\\1F903\\\\\"}.b{content:\".x{color:red}\"}"],"names":[],"mappings":"AAAA,4BAA4B"}
```

## prints {"print":"cssMinify","as":"embedded-stylesheet","minimizer":{"asset":"a.css"}}: code

```
.a:after{content:"\1F903\\"}.b{content:".x{color:red}"}
── map
{"version":3,"file":"a.css","sources":["a.css"],"sourcesContent":[".a:after{content:\"\\1F903\\\\\"}.b{content:\".x{color:red}\"}"],"names":[],"mappings":"AAAA,4BAA4B"}
```
