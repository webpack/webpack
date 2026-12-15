## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,13] colon[13,14] function[14,18|14,17] string[18,29|19,28] right-parenthesis[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[2,31]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,30] name="background" name[3,13] value[14,30]
      value: Function[14,30] name="url" name[14,17]
        value: String[18,29] value="./img.png" value[19,28]
```

## prints {"mode":"beautify"}: code

```
.a {
  background: url("./img.png");
}

```

## prints {"mode":"minify"}: code

```
.a{background:url(./img.png)}
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
.a{background:url(./img.png)}
```

## prints {"mode":"minify","renderEmbeddedSource":"as-written"}: code

```
.a{background:url(./img.png)}
```

## prints {"mode":"copy"}: code

```
.a{background:url("./img.png")}
```
