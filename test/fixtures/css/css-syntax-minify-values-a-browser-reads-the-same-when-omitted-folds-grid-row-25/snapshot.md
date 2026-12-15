## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,13] delim[13,14] ident[14,15] delim[15,16] ident[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="grid-area" name[2,11] value[12,17]
      value[0]: Ident[12,13] value="a"
      value[1]: Delim[13,14] value="/"
      value[2]: Ident[14,15] value="c"
      value[3]: Delim[15,16] value="/"
      value[4]: Ident[16,17] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
  grid-area: a/c/b;
}

```

## prints {"mode":"minify"}: code

```
a{grid-area:a/c/b}
```

## prints {"mode":"copy"}: code

```
a{grid-area:a/c/b}
```
