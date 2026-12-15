## tokenizes: tokens

```
ident[0,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,6] delim[6,7] whitespace[7,8] delim[8,9] whitespace[9,10] ident[10,11] whitespace[11,12] left-curly-bracket[12,13] whitespace[13,14] delim[14,15] hash[15,18|16,18]# whitespace[18,19] left-curly-bracket[19,20] right-curly-bracket[20,21] whitespace[21,22] right-curly-bracket[22,23] whitespace[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[4,25]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Whitespace[3,4] value=" "
    rules: QualifiedRule[6,23] block[12,23]
      prelude[0]: Delim[6,7] value="&"
      prelude[1]: Whitespace[7,8] value=" "
      prelude[2]: Delim[8,9] value=">"
      prelude[3]: Whitespace[9,10] value=" "
      prelude[4]: Ident[10,11] value="a"
      prelude[5]: Whitespace[11,12] value=" "
      rules: QualifiedRule[14,21] block[19,21]
        prelude[0]: Delim[14,15] value="&"
        prelude[1]: Hash[15,18] value="id" id name[16,18]
        prelude[2]: Whitespace[18,19] value=" "
```

## prints {"mode":"beautify"}: code

```
div {
  & > a {
    &#id {
    }
  }
}

```

## prints {"mode":"copy"}: code

```
div { & > a { &#id {} } }
```
