## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,8] whitespace[8,9] left-curly-bracket[9,10] whitespace[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[9,12]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,8] value="bEfOrE"
    prelude[3]: Whitespace[8,9] value=" "
```

## prints {"mode":"beautify"}: code

```
a:before {
}

```

## prints {"mode":"copy"}: code

```
a:bEfOrE { }
```
