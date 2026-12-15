## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,11] whitespace[11,12] left-curly-bracket[12,13] whitespace[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[12,15]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,11] value="my-pseudo"
    prelude[3]: Whitespace[11,12] value=" "
```

## prints {"mode":"beautify"}: code

```
a:my-pseudo {
}

```

## prints {"mode":"copy"}: code

```
a:my-pseudo { }
```
