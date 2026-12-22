## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,13] colon[13,14] function[14,18|14,17] string[18,50|19,49] right-parenthesis[50,51] right-curly-bracket[51,52] delim[52,53] ident[53,54] left-curly-bracket[54,55] ident[55,65] colon[65,66] function[66,70|66,69] string[70,106|71,105] right-parenthesis[106,107] right-curly-bracket[107,108] end=108
```

## parses: tree

```
Stylesheet[0,108]
  rules[0]: QualifiedRule[0,52] block[2,52]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,51] name="background" name[3,13] value[14,51]
      value: Function[14,51] name="url" name[14,17]
        value: String[18,50] value="data:image/svg+xml,<svg></svg>" value[19,49]
  rules[1]: QualifiedRule[52,108] block[54,108]
    prelude[0]: Delim[52,53] value="."
    prelude[1]: Ident[53,54] value="b"
    declarations: Declaration[55,107] name="background" name[55,65] value[66,107]
      value: Function[66,107] name="url" name[66,69]
        value: String[70,106] value="data:image/svg+xml,<svg><g/></svg>" value[71,105]
```

## prints {"mode":"beautify"}: code

```
.a {
  background: url("data:image/svg+xml,<svg></svg>");
}
.b {
  background: url("data:image/svg+xml,<svg><g/></svg>");
}

```

## prints {"mode":"minify"}: code

```
.a{background:url(data:image/svg+xml,<svg></svg>)}.b{background:url(data:image/svg+xml,<svg><g/></svg>)}
```

## prints {"mode":"copy"}: code

```
.a{background:url("data:image/svg+xml,<svg></svg>")}.b{background:url("data:image/svg+xml,<svg><g/></svg>")}
```

## prints {"print":"processAsync","mode":"minify","declareCharset":true,"renderEmbeddedSource":{"name":"answers","options":{"svg":"<svg>é</svg>"}}}: code

```
@charset "UTF-8";.a{background:url(data:image/svg+xml,<svg>é</svg>)}.b{background:url(data:image/svg+xml,<svg>é</svg>)}
```

## prints {"print":"processAsync","mode":"minify","declareCharset":true,"renderEmbeddedSource":{"fixture":"lateNonAscii"}}: code

```
@charset "UTF-8";.a{background:url(data:image/svg+xml,<svg></svg>)}.b{background:url(data:image/svg+xml,<svg><g>é</g></svg>)}
```
