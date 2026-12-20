## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,13] colon[13,14] function[14,18|14,17] string[18,52|19,51] right-parenthesis[52,53] semicolon[53,54] ident[54,55] colon[55,56] function[56,60|56,59] string[60,67|61,66] right-parenthesis[67,68] right-curly-bracket[68,69] delim[69,70] ident[70,71] left-curly-bracket[71,72] ident[72,82] colon[82,83] url[83,93|87,92] right-curly-bracket[93,94] end=94
```

## parses: tree

```
Stylesheet[0,94]
  rules[0]: QualifiedRule[0,69] block[2,69]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,53] name="background" name[3,13] value[14,53]
      value: Function[14,53] name="url" name[14,17]
        value: String[18,52] value="data:image/svg+xml,<svg>\\</svg>" value[19,51]
    declarations[1]: Declaration[54,68] name="b" name[54,55] value[56,68]
      value: Function[56,68] name="url" name[56,59]
        value: String[60,67] value="x.png" value[61,66]
  rules[1]: QualifiedRule[69,94] block[71,94]
    prelude[0]: Delim[69,70] value="."
    prelude[1]: Ident[70,71] value="b"
    declarations: Declaration[72,93] name="background" name[72,82] value[83,93]
      value: Url[83,93] value="x.png" value[87,92]
```

## prints {"mode":"beautify"}: code

```
.a {
  background: url("data:image/svg+xml,<svg>\\</svg>");
  b: url("x.png");
}
.b {
  background: url(x.png);
}

```

## prints {"mode":"minify"}: code

```
.a{background:url("data:image/svg+xml,<svg>\\</svg>");b:url(x.png)}.b{background:url(x.png)}
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":"offers"}: code

```
.a{background:url("data:image/svg+xml,<svg>\\</svg>");b:url(x.png)}.b{background:url(x.png)}
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":{"name":"as-written","async":true}}: code

```
.a{background:url("data:image/svg+xml,<svg>\\</svg>");b:url(x.png)}.b{background:url(x.png)}
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
.a{background:url("data:image/svg+xml,<svg>\\</svg>");b:url(x.png)}.b{background:url(x.png)}
```

## prints {"mode":"copy"}: code

```
.a{background:url("data:image/svg+xml,<svg>\\</svg>");b:url("x.png")}.b{background:url(x.png)}
```
