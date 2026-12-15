## tokenizes: tokens

```
ident[0,1] whitespace[1,2] ident[2,3] whitespace[3,4] colon[4,5] function[5,8|5,7] delim[8,9] ident[9,12] right-parenthesis[12,13] whitespace[13,14] left-curly-bracket[14,15] whitespace[15,16] ident[16,21] colon[21,22] whitespace[22,23] ident[23,26] semicolon[26,27] whitespace[27,28] right-curly-bracket[28,29] whitespace[29,30] ident[30,31] whitespace[31,32] colon[32,33] function[33,36|33,35] delim[36,37] ident[37,40] right-parenthesis[40,41] whitespace[41,42] left-curly-bracket[42,43] whitespace[43,44] ident[44,49] colon[49,50] whitespace[50,51] ident[51,54] semicolon[54,55] whitespace[55,56] right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules[0]: QualifiedRule[0,29] block[14,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Ident[2,3] value="b"
    prelude[3]: Whitespace[3,4] value=" "
    prelude[4]: Colon[4,5] value=":"
    prelude[5]: Function[5,13] name="is" name[5,7]
      value[0]: Delim[8,9] value="."
      value[1]: Ident[9,12] value="foo"
    prelude[6]: Whitespace[13,14] value=" "
    declarations: Declaration[16,26] name="color" name[16,21] value[23,26]
      value: Ident[23,26] value="red"
  rules[1]: QualifiedRule[30,57] block[42,57]
    prelude[0]: Ident[30,31] value="a"
    prelude[1]: Whitespace[31,32] value=" "
    prelude[2]: Colon[32,33] value=":"
    prelude[3]: Function[33,41] name="is" name[33,35]
      value[0]: Delim[36,37] value="."
      value[1]: Ident[37,40] value="bar"
    prelude[4]: Whitespace[41,42] value=" "
    declarations: Declaration[44,54] name="color" name[44,49] value[51,54]
      value: Ident[51,54] value="red"
```

## prints {"mode":"beautify"}: code

```
a b :is(.foo) {
  color: red;
}
a :is(.bar) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a .bar,a b .foo{color:red}
```

## prints {"mode":"copy"}: code

```
a b :is(.foo) { color: red; } a :is(.bar) { color: red; }
```
