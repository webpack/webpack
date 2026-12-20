## tokenizes: tokens

```
delim[0,1] ident[1,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,6] delim[6,7] ident[7,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] delim[12,13] ident[13,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] whitespace[18,19] right-curly-bracket[19,20] whitespace[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[4,22]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,3] value="cd"
    prelude[2]: Whitespace[3,4] value=" "
    rules: QualifiedRule[6,20] block[10,20]
      prelude[0]: Delim[6,7] value="."
      prelude[1]: Ident[7,9] value="de"
      prelude[2]: Whitespace[9,10] value=" "
      rules: QualifiedRule[12,18] block[16,18]
        prelude[0]: Delim[12,13] value="."
        prelude[1]: Ident[13,15] value="fg"
        prelude[2]: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
.cd {
  .de {
    .fg {
    }
  }
}

```

## prints {"mode":"copy"}: code

```
.cd { .de { .fg {} } }
```
