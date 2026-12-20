## tokenizes: tokens

```
ident[0,2] delim[2,3] ident[3,7] colon[7,8] function[8,18|8,17] dimension[18,20|18,19|19,20]integer number[20,22]integer right-parenthesis[22,23] whitespace[23,24] left-curly-bracket[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[24,27]
    prelude[0]: Ident[0,2] value="ul"
    prelude[1]: Delim[2,3] value="."
    prelude[2]: Ident[3,7] value="list"
    prelude[3]: Colon[7,8] value=":"
    prelude[4]: Function[8,23] name="nth-child" name[8,17]
      value[0]: Dimension[18,20] name="n" value=2 integer name[19,20] value[18,19]
      value[1]: Number[20,22] value=1 integer value[20,22]
    prelude[5]: Whitespace[23,24] value=" "
```

## prints {"mode":"beautify"}: code

```
ul.list:nth-child(2n + 1) {
}

```

## prints {"mode":"copy"}: code

```
ul.list:nth-child(2n+1) { }
```
