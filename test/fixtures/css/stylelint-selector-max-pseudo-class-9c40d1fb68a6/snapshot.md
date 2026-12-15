## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,7] colon[7,8] ident[8,13] whitespace[13,14] left-curly-bracket[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[14,16]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,7] value="first"
    prelude[3]: Colon[7,8] value=":"
    prelude[4]: Ident[8,13] value="focus"
    prelude[5]: Whitespace[13,14] value=" "
```

## prints {"mode":"beautify"}: code

```
a:first:focus {
}

```

## prints {"mode":"copy"}: code

```
a:first:focus {}
```
