## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] ident[2,6] delim[6,7] string[7,14|8,13] right-square-bracket[14,15] colon[15,16] function[16,26|16,25] dimension[26,28|26,27|27,28]integer number[28,30]integer right-parenthesis[30,31] whitespace[31,32] left-curly-bracket[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[32,35]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: SimpleBlock[1,15] value="["
      value[0]: Ident[2,6] value="href"
      value[1]: Delim[6,7] value="="
      value[2]: String[7,14] value="place" value[8,13]
    prelude[2]: Colon[15,16] value=":"
    prelude[3]: Function[16,31] name="nth-child" name[16,25]
      value[0]: Dimension[26,28] name="n" value=2 integer name[27,28] value[26,27]
      value[1]: Number[28,30] value=1 integer value[28,30]
    prelude[4]: Whitespace[31,32] value=" "
```

## prints {"mode":"beautify"}: code

```
a[href="place"]:nth-child(2n + 1) {
}

```

## prints {"mode":"copy"}: code

```
a[href='place']:nth-child(2n+1) { }
```
