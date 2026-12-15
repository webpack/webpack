## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,5|2,4] colon[5,6] function[6,9|6,8] delim[9,10] ident[10,11] comma[11,12] whitespace[12,13] delim[13,14] ident[14,15] right-parenthesis[15,16] comma[16,17] whitespace[17,18] colon[18,19] function[19,22|19,21] delim[22,23] ident[23,24] comma[24,25] whitespace[25,26] delim[26,27] ident[27,28] right-parenthesis[28,29] right-parenthesis[29,30] whitespace[30,31] left-curly-bracket[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[31,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,30] name="is" name[2,4]
      value[0]: Colon[5,6] value=":"
      value[1]: Function[6,16] name="is" name[6,8]
        value[0]: Delim[9,10] value="."
        value[1]: Ident[10,11] value="b"
        value[2]: Comma[11,12] value=","
        value[3]: Whitespace[12,13] value=" "
        value[4]: Delim[13,14] value="."
        value[5]: Ident[14,15] value="c"
      value[2]: Comma[16,17] value=","
      value[3]: Whitespace[17,18] value=" "
      value[4]: Colon[18,19] value=":"
      value[5]: Function[19,29] name="is" name[19,21]
        value[0]: Delim[22,23] value="."
        value[1]: Ident[23,24] value="d"
        value[2]: Comma[24,25] value=","
        value[3]: Whitespace[25,26] value=" "
        value[4]: Delim[26,27] value="."
        value[5]: Ident[27,28] value="e"
    prelude[3]: Whitespace[30,31] value=" "
```

## prints {"mode":"beautify"}: code

```
a:is(:is(.b, .c), :is(.d, .e)) {
}

```

## prints {"mode":"copy"}: code

```
a:is(:is(.b, .c), :is(.d, .e)) {}
```
