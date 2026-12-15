## tokenizes: tokens

```
colon[0,1] ident[1,11] whitespace[11,12] left-curly-bracket[12,13] right-curly-bracket[13,14] whitespace[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,14] block[12,14]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,11] value="fullscreen"
    prelude[2]: Whitespace[11,12] value=" "
```

## prints {"mode":"beautify"}: code

```
:fullscreen {
}

```

## prints {"mode":"copy"}: code

```
:fullscreen {}

```
