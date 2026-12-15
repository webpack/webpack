## tokenizes: tokens

```
delim[0,1] ident[1,9] left-curly-bracket[9,10] ident[10,11] colon[11,12] ident[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[9,14]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,9] value="-1x"
    declarations: Declaration[10,13] name="a" name[10,11] value[12,13]
      value: Ident[12,13] value="b"
```

## prints {"mode":"beautify"}: code

```
.\2d\31 x {
  a: b;
}

```

## prints {"mode":"minify"}: code

```
.\2d 1x{a:b}
```

## prints {"mode":"copy"}: code

```
.\2d\31 x{a:b}
```
