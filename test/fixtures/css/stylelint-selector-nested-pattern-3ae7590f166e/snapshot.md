## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] whitespace[7,8] left-curly-bracket[8,9] whitespace[9,10] ident[10,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] whitespace[17,18] right-curly-bracket[18,19] whitespace[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[2,21]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,19] block[8,19]
      prelude[0]: Ident[4,7] value="DIV"
      prelude[1]: Whitespace[7,8] value=" "
      rules: QualifiedRule[10,17] block[15,17]
        prelude[0]: Ident[10,14] value="SPAN"
        prelude[1]: Whitespace[14,15] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  DIV {
    SPAN {
    }
  }
}

```

## prints {"mode":"copy"}: code

```
a { DIV { SPAN {} } }
```
