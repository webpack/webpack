## tokenizes: tokens

```
delim[0,1] ident[1,2] colon[2,3] function[3,7|3,6] delim[7,8] ident[8,9] right-parenthesis[9,10] whitespace[10,11] delim[11,12] ident[12,13] colon[13,14] function[14,22|14,21] delim[22,23] ident[23,24] comma[24,25] whitespace[25,26] delim[26,27] ident[27,28] right-parenthesis[28,29] whitespace[29,30] delim[30,31] ident[31,32] colon[32,33] function[33,41|33,40] delim[41,42] ident[42,43] comma[43,44] whitespace[44,45] delim[45,46] ident[46,47] right-parenthesis[47,48] whitespace[48,49] left-curly-bracket[49,50] whitespace[50,51] ident[51,56] colon[56,57] whitespace[57,58] ident[58,61] semicolon[61,62] whitespace[62,63] right-curly-bracket[63,64] whitespace[64,65] delim[65,66] ident[66,67] whitespace[67,68] left-curly-bracket[68,69] whitespace[69,70] ident[70,75] colon[75,76] whitespace[76,77] ident[77,80] semicolon[80,81] whitespace[81,82] right-curly-bracket[82,83] end=83
```

## parses: tree

```
Stylesheet[0,83]
  rules[0]: QualifiedRule[0,64] block[49,64]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Function[3,10] name="not" name[3,6]
      value[0]: Delim[7,8] value="."
      value[1]: Ident[8,9] value="b"
    prelude[4]: Whitespace[10,11] value=" "
    prelude[5]: Delim[11,12] value="."
    prelude[6]: Ident[12,13] value="c"
    prelude[7]: Colon[13,14] value=":"
    prelude[8]: Function[14,29] name="matches" name[14,21]
      value[0]: Delim[22,23] value="."
      value[1]: Ident[23,24] value="d"
      value[2]: Comma[24,25] value=","
      value[3]: Whitespace[25,26] value=" "
      value[4]: Delim[26,27] value="."
      value[5]: Ident[27,28] value="e"
    prelude[9]: Whitespace[29,30] value=" "
    prelude[10]: Delim[30,31] value="."
    prelude[11]: Ident[31,32] value="f"
    prelude[12]: Colon[32,33] value=":"
    prelude[13]: Function[33,48] name="unknown" name[33,40]
      value[0]: Delim[41,42] value="."
      value[1]: Ident[42,43] value="g"
      value[2]: Comma[43,44] value=","
      value[3]: Whitespace[44,45] value=" "
      value[4]: Delim[45,46] value="."
      value[5]: Ident[46,47] value="h"
    prelude[14]: Whitespace[48,49] value=" "
    declarations: Declaration[51,61] name="color" name[51,56] value[58,61]
      value: Ident[58,61] value="red"
  rules[1]: QualifiedRule[65,83] block[68,83]
    prelude[0]: Delim[65,66] value="."
    prelude[1]: Ident[66,67] value="a"
    prelude[2]: Whitespace[67,68] value=" "
    declarations: Declaration[70,80] name="color" name[70,75] value[77,80]
      value: Ident[77,80] value="red"
```

## prints {"mode":"beautify"}: code

```
.a:not(.b) .c:matches(.d, .e) .f:unknown(.g, .h) {
  color: red;
}
.a {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a:not(.b) .c:matches(.d,.e) .f:unknown(.g,.h){color:red}.a{color:red}
```

## prints {"mode":"copy"}: code

```
.a:not(.b) .c:matches(.d, .e) .f:unknown(.g, .h) { color: red; } .a { color: red; }
```
