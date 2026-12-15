## tokenizes: tokens

```
delim[0,1] ident[1,3] comma[3,4] whitespace[4,5] delim[5,6] ident[6,8] whitespace[8,9] left-curly-bracket[9,10] whitespace[10,11] delim[11,12] whitespace[12,13] delim[13,14] whitespace[14,15] delim[15,16] ident[16,18] whitespace[18,19] left-curly-bracket[19,20] right-curly-bracket[20,21] whitespace[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[9,23]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,3] value="ab"
    prelude[2]: Comma[3,4] value=","
    prelude[3]: Whitespace[4,5] value=" "
    prelude[4]: Delim[5,6] value="."
    prelude[5]: Ident[6,8] value="cd"
    prelude[6]: Whitespace[8,9] value=" "
    rules: QualifiedRule[11,21] block[19,21]
      prelude[0]: Delim[11,12] value="&"
      prelude[1]: Whitespace[12,13] value=" "
      prelude[2]: Delim[13,14] value=">"
      prelude[3]: Whitespace[14,15] value=" "
      prelude[4]: Delim[15,16] value="."
      prelude[5]: Ident[16,18] value="de"
      prelude[6]: Whitespace[18,19] value=" "
```

## prints {"mode":"beautify"}: code

```
.ab,
.cd {
  & > .de {
  }
}

```

## prints {"mode":"copy"}: code

```
.ab, .cd { & > .de {} }
```
