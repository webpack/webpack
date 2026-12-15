## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,12] colon[12,13] ident[13,14] delim[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[2,15]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,15] name="grid-area" name[3,12] value[13,15]
      value[0]: Ident[13,14] value="a"
      value[1]: Delim[14,15] value="/"
```

## prints {"mode":"beautify"}: code

```
.a {
  grid-area: a/;
}

```

## prints {"mode":"minify"}: code

```
.a{grid-area:a/}
```

## prints {"mode":"copy"}: code

```
.a{grid-area:a/
```
