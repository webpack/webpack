## tokenizes: tokens

```
colon[0,1] function[1,4|1,3] delim[4,5] ident[5,6] whitespace[6,7] delim[7,8] whitespace[8,9] delim[9,10] ident[10,11] comma[11,12] whitespace[12,13] delim[13,14] ident[14,15] whitespace[15,16] delim[16,17] whitespace[17,18] delim[18,19] ident[19,20] right-parenthesis[20,21] left-curly-bracket[21,22] ident[22,27] colon[27,28] ident[28,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[21,32]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,21] name="is" name[1,3]
      value[0]: Delim[4,5] value="."
      value[1]: Ident[5,6] value="a"
      value[2]: Whitespace[6,7] value=" "
      value[3]: Delim[7,8] value=">"
      value[4]: Whitespace[8,9] value=" "
      value[5]: Delim[9,10] value="."
      value[6]: Ident[10,11] value="b"
      value[7]: Comma[11,12] value=","
      value[8]: Whitespace[12,13] value=" "
      value[9]: Delim[13,14] value="."
      value[10]: Ident[14,15] value="c"
      value[11]: Whitespace[15,16] value=" "
      value[12]: Delim[16,17] value="~"
      value[13]: Whitespace[17,18] value=" "
      value[14]: Delim[18,19] value="."
      value[15]: Ident[19,20] value="d"
    declarations: Declaration[22,31] name="color" name[22,27] value[28,31]
      value: Ident[28,31] value="red"
```

## prints {"mode":"beautify"}: code

```
:is(.a > .b, .c ~ .d) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:is(.a>.b,.c~.d){color:red}
```

## prints {"mode":"copy"}: code

```
:is(.a > .b, .c ~ .d){color:red}
```
