## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] ident[8,9] whitespace[9,10] left-curly-bracket[10,11] right-curly-bracket[11,12] whitespace[12,13] right-curly-bracket[13,14] whitespace[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[2,16]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,14] block[6,14]
      prelude[0]: Ident[4,5] value="a"
      prelude[1]: Whitespace[5,6] value=" "
      rules: QualifiedRule[8,12] block[10,12]
        prelude[0]: Ident[8,9] value="a"
        prelude[1]: Whitespace[9,10] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  a {
    a {
    }
  }
}

```

## prints {"mode":"copy"}: code

```
a { a { a {} } }
```
