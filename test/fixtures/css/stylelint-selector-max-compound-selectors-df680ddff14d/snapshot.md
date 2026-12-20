## tokenizes: tokens

```
ident[0,3] colon[3,4] ident[4,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] delim[12,13] ident[13,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] whitespace[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[10,20]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Colon[3,4] value=":"
    prelude[2]: Ident[4,9] value="hover"
    prelude[3]: Whitespace[9,10] value=" "
    rules: QualifiedRule[12,18] block[16,18]
      prelude[0]: Delim[12,13] value="."
      prelude[1]: Ident[13,15] value="de"
      prelude[2]: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
div:hover {
  .de {
  }
}

```

## prints {"mode":"copy"}: code

```
div:hover { .de {} }
```
