## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] colon[17,18] whitespace[18,19] dimension[19,24|19,22|22,24]integer right-parenthesis[24,25] whitespace[25,26] left-curly-bracket[26,27] whitespace[27,28] ident[28,31] hash[31,37|32,37]# whitespace[37,38] left-curly-bracket[38,39] right-curly-bracket[39,40] whitespace[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: AtRule[0,42] name="media" name[1,6] block[26,42]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,25] value="("
      value[0]: Ident[8,17] value="min-width"
      value[1]: Colon[17,18] value=":"
      value[2]: Whitespace[18,19] value=" "
      value[3]: Dimension[19,24] name="px" value=700 integer name[22,24] value[19,22]
    prelude[2]: Whitespace[25,26] value=" "
    rules: QualifiedRule[28,40] block[38,40]
      prelude[0]: Ident[28,31] value="div"
      prelude[1]: Hash[31,37] value="thing" id name[32,37]
      prelude[2]: Whitespace[37,38] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (min-width: 700px) {
  div#thing {
  }
}

```

## prints {"mode":"copy"}: code

```
@media (min-width: 700px) { div#thing {} }
```
