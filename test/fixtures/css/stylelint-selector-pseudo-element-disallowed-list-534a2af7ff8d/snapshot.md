## tokenizes: tokens

```
colon[0,1] colon[1,2] ident[2,12] whitespace[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[13,15]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,12] value="first-line"
    prelude[3]: Whitespace[12,13] value=" "
```

## prints {"mode":"beautify"}: code

```
::first-line {
}

```

## prints {"mode":"copy"}: code

```
::first-line {}
```
