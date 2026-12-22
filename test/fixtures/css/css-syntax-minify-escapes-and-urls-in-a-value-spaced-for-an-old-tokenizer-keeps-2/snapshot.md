## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,13] colon[13,14] url[14,23|18,22] ident[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[2,25]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,24] name="background" name[3,13] value[14,24]
      value[0]: Url[14,23] value="a)b" value[18,22]
      value[1]: Ident[23,24] value="c"
```

## prints {"mode":"beautify"}: code

```
.a {
  background: url(a\)b)c;
}

```

## prints {"mode":"minify"}: code

```
.a{background:url(a\)b)c}
```

## prints {"mode":"copy"}: code

```
.a{background:url(a\)b)c}
```

## prints {"mode":"minify","environment":{"browsers":["ie 11"]}}: code

```
.a{background:url(a\)b) c}
```
