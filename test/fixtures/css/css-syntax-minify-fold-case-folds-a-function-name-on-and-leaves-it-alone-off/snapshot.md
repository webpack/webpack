## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,13] colon[13,14] url[14,24|18,23] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[2,25]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,24] name="background" name[3,13] value[14,24]
      value: Url[14,24] value="x.png" value[18,23]
```

## prints {"mode":"beautify"}: code

```
.a {
  background: url(x.png);
}

```

## prints {"mode":"minify"}: code

```
.a{background:url(x.png)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"foldCase":false}}: code

```
.a{background:URL(x.png)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"foldCase":true}}: code

```
.a{background:url(x.png)}
```

## prints {"mode":"copy"}: code

```
.a{background:URL(x.png)}
```
