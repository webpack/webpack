## prints {"mode":"beautify"}: code

```
a:nth-child(2N .OF) {
}
[a=BAR I S] {
}

```

## prints {"mode":"copy"}: code

```
a:NTH-CHILD(2N .OF) {}
[a=BAR I S] {}

```

## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,12|2,11] dimension[12,14|12,13|13,14]integer whitespace[14,15] delim[15,16] ident[16,18] right-parenthesis[18,19] whitespace[19,20] left-curly-bracket[20,21] right-curly-bracket[21,22] whitespace[22,23] left-square-bracket[23,24] ident[24,25] delim[25,26] ident[26,29] whitespace[29,30] ident[30,31] whitespace[31,32] ident[32,33] right-square-bracket[33,34] whitespace[34,35] left-curly-bracket[35,36] right-curly-bracket[36,37] whitespace[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules[0]: QualifiedRule[0,22] block[20,22]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,19] name="NTH-CHILD" name[2,11]
      value[0]: Dimension[12,14] name="N" value=2 integer name[13,14] value[12,13]
      value[1]: Whitespace[14,15] value=" "
      value[2]: Delim[15,16] value="."
      value[3]: Ident[16,18] value="OF"
    prelude[3]: Whitespace[19,20] value=" "
  rules[1]: QualifiedRule[23,37] block[35,37]
    prelude[0]: SimpleBlock[23,34] value="["
      value[0]: Ident[24,25] value="a"
      value[1]: Delim[25,26] value="="
      value[2]: Ident[26,29] value="BAR"
      value[3]: Whitespace[29,30] value=" "
      value[4]: Ident[30,31] value="I"
      value[5]: Whitespace[31,32] value=" "
      value[6]: Ident[32,33] value="S"
    prelude[1]: Whitespace[34,35] value=" "
```
