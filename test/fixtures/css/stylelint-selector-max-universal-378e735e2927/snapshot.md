## tokenizes: tokens

```
delim[0,1] comma[1,2] whitespace[2,3] delim[3,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] delim[7,8] whitespace[8,9] delim[9,10] whitespace[10,11] delim[11,12] whitespace[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] whitespace[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[5,17]
    prelude[0]: Delim[0,1] value="*"
    prelude[1]: Comma[1,2] value=","
    prelude[2]: Whitespace[2,3] value=" "
    prelude[3]: Delim[3,4] value="*"
    prelude[4]: Whitespace[4,5] value=" "
    rules: QualifiedRule[7,15] block[13,15]
      prelude[0]: Delim[7,8] value="&"
      prelude[1]: Whitespace[8,9] value=" "
      prelude[2]: Delim[9,10] value=">"
      prelude[3]: Whitespace[10,11] value=" "
      prelude[4]: Delim[11,12] value="*"
      prelude[5]: Whitespace[12,13] value=" "
```

## prints {"mode":"beautify"}: code

```
*,
* {
  & > * {
  }
}

```

## prints {"mode":"copy"}: code

```
*, * { & > * {} }
```
