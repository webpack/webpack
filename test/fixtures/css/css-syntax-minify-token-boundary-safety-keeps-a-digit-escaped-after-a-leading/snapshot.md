## tokenizes: tokens

```
delim[0,1] ident[1,7] left-curly-bracket[7,8] ident[8,9] colon[9,10] ident[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[7,12]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,7] value="-1x"
    declarations: Declaration[8,11] name="a" name[8,9] value[10,11]
      value: Ident[10,11] value="b"
```

## prints {"mode":"beautify"}: code

```
.-\31 x {
  a: b;
}

```

## prints {"mode":"minify"}: code

```
.-\31x{a:b}
```

## prints {"mode":"copy"}: code

```
.-\31 x{a:b}
```
