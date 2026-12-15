## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,4] colon[4,5] ident[5,6] comma[6,7] end=7
```

## parses: tree

```
Stylesheet[0,7]
  rules: QualifiedRule[0,7] block[2,7]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,7] name="b" name[3,4] value[5,7]
      value[0]: Ident[5,6] value="c"
      value[1]: Comma[6,7] value=","
```

## prints {"mode":"beautify"}: code

```
.a {
  b: c,;
}

```

## prints {"mode":"minify"}: code

```
.a{b:c,}
```

## prints {"mode":"copy"}: code

```
.a{b:c,
```
