## tokenizes: tokens

```
ident[0,3] colon[3,4] colon[4,5] ident[5,12] whitespace[12,13] left-curly-bracket[13,14] whitespace[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[13,16]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Colon[3,4] value=":"
    prelude[2]: Colon[4,5] value=":"
    prelude[3]: Ident[5,12] value="content"
    prelude[4]: Whitespace[12,13] value=" "
```

## prints {"mode":"beautify"}: code

```
div::content {
}

```

## prints {"mode":"copy"}: code

```
div::content { }
```
