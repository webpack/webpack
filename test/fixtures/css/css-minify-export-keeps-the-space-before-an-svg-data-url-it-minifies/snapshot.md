## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,13] colon[13,14] ident[14,17] whitespace[17,18] function[18,22|18,21] string[22,54|23,53] right-parenthesis[54,55] right-curly-bracket[55,56] delim[56,57] ident[57,58] left-curly-bracket[58,59] ident[59,69] colon[69,70] ident[70,79] whitespace[79,80] url[80,115|84,114] right-curly-bracket[115,116] end=116
```

## parses: tree

```
Stylesheet[0,116]
  rules[0]: QualifiedRule[0,56] block[2,56]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,55] name="background" name[3,13] value[14,55]
      value[0]: Ident[14,17] value="red"
      value[1]: Whitespace[17,18] value=" "
      value[2]: Function[18,55] name="url" name[18,21]
        value: String[22,54] value="data:image/svg+xml,<svg></svg>" value[23,53]
  rules[1]: QualifiedRule[56,116] block[58,116]
    prelude[0]: Delim[56,57] value="."
    prelude[1]: Ident[57,58] value="b"
    declarations: Declaration[59,115] name="background" name[59,69] value[70,115]
      value[0]: Ident[70,79] value="no-repeat"
      value[1]: Whitespace[79,80] value=" "
      value[2]: Url[80,115] value="data:image/svg+xml,<svg></svg>" value[84,114]
```

## prints {"mode":"beautify"}: code

```
.a {
  background: red url("data:image/svg+xml,<svg></svg>");
}
.b {
  background: no-repeat url(data:image/svg+xml,<svg></svg>);
}

```

## prints {"mode":"minify"}: code

```
.a{background:red url(data:image/svg+xml,<svg></svg>)}.b{background:no-repeat url(data:image/svg+xml,<svg></svg>)}
```

## prints {"print":"cssMinify","svg":true}: code

```
.a{background:red url(data:image/svg+xml,<svg/>)}.b{background:no-repeat url(data:image/svg+xml,<svg/>)}
── map
{"version":3,"file":"index.css","sources":["index.css"],"sourcesContent":[".a{background:red url(\"data:image/svg+xml,<svg></svg>\")}.b{background:no-repeat url(data:image/svg+xml,<svg></svg>)}"],"names":[],"mappings":"AAAA,iDAAwD"}
```

## prints {"mode":"copy"}: code

```
.a{background:red url("data:image/svg+xml,<svg></svg>")}.b{background:no-repeat url(data:image/svg+xml,<svg></svg>)}
```
