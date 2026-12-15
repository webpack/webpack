## tokenizes: tokens

```
colon[0,1] function[1,4|1,3] ident[4,5] comma[5,6] whitespace[6,7] ident[7,8] right-parenthesis[8,9] whitespace[9,10] ident[10,11] whitespace[11,12] left-curly-bracket[12,13] right-curly-bracket[13,14] whitespace[14,15] ident[15,16] comma[16,17] whitespace[17,18] ident[18,19] whitespace[19,20] left-curly-bracket[20,21] whitespace[21,22] delim[22,23] whitespace[23,24] ident[24,25] whitespace[25,26] left-curly-bracket[26,27] right-curly-bracket[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules[0]: QualifiedRule[0,14] block[12,14]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,9] name="is" name[1,3]
      value[0]: Ident[4,5] value="a"
      value[1]: Comma[5,6] value=","
      value[2]: Whitespace[6,7] value=" "
      value[3]: Ident[7,8] value="b"
    prelude[2]: Whitespace[9,10] value=" "
    prelude[3]: Ident[10,11] value="c"
    prelude[4]: Whitespace[11,12] value=" "
  rules[1]: QualifiedRule[15,30] block[20,30]
    prelude[0]: Ident[15,16] value="a"
    prelude[1]: Comma[16,17] value=","
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: Ident[18,19] value="b"
    prelude[4]: Whitespace[19,20] value=" "
    rules: QualifiedRule[22,28] block[26,28]
      prelude[0]: Delim[22,23] value="&"
      prelude[1]: Whitespace[23,24] value=" "
      prelude[2]: Ident[24,25] value="c"
      prelude[3]: Whitespace[25,26] value=" "
```

## prints {"mode":"beautify"}: code

```
:is(a, b) c {
}
a,
b {
  & c {
  }
}

```

## prints {"mode":"copy"}: code

```
:is(a, b) c {} a, b { & c {} }
```
