## tokenizes: tokens

```
colon[0,1] colon[1,2] ident[2,11] whitespace[11,12] left-curly-bracket[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[12,14]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,11] value="selection"
    prelude[3]: Whitespace[11,12] value=" "
```

## prints {"mode":"beautify"}: code

```
::selection {
}

```

## prints {"mode":"copy"}: code

```
::selection {}
```
