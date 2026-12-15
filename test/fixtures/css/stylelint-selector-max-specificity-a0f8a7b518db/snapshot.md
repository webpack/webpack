## tokenizes: tokens

```
delim[0,1] ident[1,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,6] delim[6,7] ident[7,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] delim[12,13] ident[13,15] whitespace[15,16] delim[16,17] whitespace[17,18] delim[18,19] whitespace[19,20] left-curly-bracket[20,21] right-curly-bracket[21,22] whitespace[22,23] right-curly-bracket[23,24] whitespace[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[4,26]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,3] value="cd"
    prelude[2]: Whitespace[3,4] value=" "
    rules: QualifiedRule[6,24] block[10,24]
      prelude[0]: Delim[6,7] value="."
      prelude[1]: Ident[7,9] value="de"
      prelude[2]: Whitespace[9,10] value=" "
      rules: QualifiedRule[12,22] block[20,22]
        prelude[0]: Delim[12,13] value="."
        prelude[1]: Ident[13,15] value="fg"
        prelude[2]: Whitespace[15,16] value=" "
        prelude[3]: Delim[16,17] value=">"
        prelude[4]: Whitespace[17,18] value=" "
        prelude[5]: Delim[18,19] value="&"
        prelude[6]: Whitespace[19,20] value=" "
```

## prints {"mode":"beautify"}: code

```
.cd {
  .de {
    .fg > & {
    }
  }
}

```

## prints {"mode":"copy"}: code

```
.cd { .de { .fg > & {} } }
```
