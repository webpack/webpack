## tokenizes: tokens

```
ident[0,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] delim[8,9] colon[9,10] ident[10,17] whitespace[17,18] left-curly-bracket[18,19] right-curly-bracket[19,20] whitespace[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[6,22]
    prelude[0]: Ident[0,5] value="label"
    prelude[1]: Whitespace[5,6] value=" "
    rules: QualifiedRule[8,20] block[18,20]
      prelude[0]: Delim[8,9] value="&"
      prelude[1]: Colon[9,10] value=":"
      prelude[2]: Ident[10,17] value="enabled"
      prelude[3]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
label {
  &:enabled {
  }
}

```

## prints {"mode":"copy"}: code

```
label { &:enabled {} }
```
