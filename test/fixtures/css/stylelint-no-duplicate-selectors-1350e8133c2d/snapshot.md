## tokenizes: tokens

```
colon[0,1] function[1,4|1,3] ident[4,5] comma[5,6] whitespace[6,7] ident[7,8] right-parenthesis[8,9] comma[9,10] whitespace[10,11] colon[11,12] function[12,15|12,14] ident[15,16] comma[16,17] whitespace[17,18] ident[18,19] right-parenthesis[19,20] whitespace[20,21] left-curly-bracket[21,22] right-curly-bracket[22,23] whitespace[23,24] colon[24,25] function[25,28|25,27] ident[28,29] comma[29,30] whitespace[30,31] ident[31,32] right-parenthesis[32,33] comma[33,34] whitespace[34,35] colon[35,36] function[36,39|36,38] ident[39,40] comma[40,41] whitespace[41,42] ident[42,43] right-parenthesis[43,44] whitespace[44,45] left-curly-bracket[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules[0]: QualifiedRule[0,23] block[21,23]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,9] name="is" name[1,3]
      value[0]: Ident[4,5] value="a"
      value[1]: Comma[5,6] value=","
      value[2]: Whitespace[6,7] value=" "
      value[3]: Ident[7,8] value="c"
    prelude[2]: Comma[9,10] value=","
    prelude[3]: Whitespace[10,11] value=" "
    prelude[4]: Colon[11,12] value=":"
    prelude[5]: Function[12,20] name="is" name[12,14]
      value[0]: Ident[15,16] value="b"
      value[1]: Comma[16,17] value=","
      value[2]: Whitespace[17,18] value=" "
      value[3]: Ident[18,19] value="c"
    prelude[6]: Whitespace[20,21] value=" "
  rules[1]: QualifiedRule[24,47] block[45,47]
    prelude[0]: Colon[24,25] value=":"
    prelude[1]: Function[25,33] name="is" name[25,27]
      value[0]: Ident[28,29] value="b"
      value[1]: Comma[29,30] value=","
      value[2]: Whitespace[30,31] value=" "
      value[3]: Ident[31,32] value="c"
    prelude[2]: Comma[33,34] value=","
    prelude[3]: Whitespace[34,35] value=" "
    prelude[4]: Colon[35,36] value=":"
    prelude[5]: Function[36,44] name="is" name[36,38]
      value[0]: Ident[39,40] value="c"
      value[1]: Comma[40,41] value=","
      value[2]: Whitespace[41,42] value=" "
      value[3]: Ident[42,43] value="a"
    prelude[6]: Whitespace[44,45] value=" "
```

## prints {"mode":"beautify"}: code

```
:is(a, c),
:is(b, c) {
}
:is(b, c),
:is(c, a) {
}

```

## prints {"mode":"copy"}: code

```
:is(a, c), :is(b, c) {} :is(b, c), :is(c, a) {}
```
