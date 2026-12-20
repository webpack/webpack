## tokenizes: tokens

```
delim[0,1] ident[1,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,6] delim[6,7] ident[7,9] whitespace[9,10] delim[10,11] whitespace[11,12] delim[12,13] whitespace[13,14] left-curly-bracket[14,15] right-curly-bracket[15,16] whitespace[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[4,18]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,3] value="cd"
    prelude[2]: Whitespace[3,4] value=" "
    rules: QualifiedRule[6,16] block[14,16]
      prelude[0]: Delim[6,7] value="."
      prelude[1]: Ident[7,9] value="de"
      prelude[2]: Whitespace[9,10] value=" "
      prelude[3]: Delim[10,11] value=">"
      prelude[4]: Whitespace[11,12] value=" "
      prelude[5]: Delim[12,13] value="&"
      prelude[6]: Whitespace[13,14] value=" "
```

## prints {"mode":"beautify"}: code

```
.cd {
  .de > & {
  }
}

```

## prints {"mode":"copy"}: code

```
.cd { .de > & {} }
```
