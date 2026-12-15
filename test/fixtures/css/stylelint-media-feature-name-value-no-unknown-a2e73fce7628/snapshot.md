## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] colon[13,14] whitespace[14,15] function[15,19|15,18] function[19,23|19,22] dimension[23,28|23,25|25,28]integer right-parenthesis[28,29] whitespace[29,30] delim[30,31] whitespace[31,32] dimension[32,36|32,34|34,36]integer comma[36,37] whitespace[37,38] dimension[38,43|38,41|41,43]integer right-parenthesis[43,44] right-parenthesis[44,45] whitespace[45,46] left-curly-bracket[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: AtRule[0,48] name="media" name[1,6] block[46,48]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,45] value="("
      value[0]: Ident[8,13] value="width"
      value[1]: Colon[13,14] value=":"
      value[2]: Whitespace[14,15] value=" "
      value[3]: Function[15,44] name="max" name[15,18]
        value[0]: Function[19,29] name="sin" name[19,22]
          value: Dimension[23,28] name="deg" value=90 integer name[25,28] value[23,25]
        value[1]: Whitespace[29,30] value=" "
        value[2]: Delim[30,31] value="*"
        value[3]: Whitespace[31,32] value=" "
        value[4]: Dimension[32,36] name="px" value=10 integer name[34,36] value[32,34]
        value[5]: Comma[36,37] value=","
        value[6]: Whitespace[37,38] value=" "
        value[7]: Dimension[38,43] name="px" value=100 integer name[41,43] value[38,41]
    prelude[2]: Whitespace[45,46] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (width: max(sin(90deg) * 10px, 100px)) {
}

```

## prints {"mode":"copy"}: code

```
@media (width: max(sin(90deg) * 10px, 100px)) {}
```
