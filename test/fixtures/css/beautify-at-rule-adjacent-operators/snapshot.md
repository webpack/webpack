## tokenizes: tokens

```
at-keyword[0,8|1,8] whitespace[8,9] ident[9,10] delim[10,11] delim[11,12] left-parenthesis[12,13] ident[13,14] right-parenthesis[14,15] semicolon[15,16] whitespace[16,17] at-keyword[17,25|18,25] whitespace[25,26] ident[26,27] delim[27,28] delim[28,29] left-parenthesis[29,30] ident[30,31] right-parenthesis[31,32] semicolon[32,33] whitespace[33,34] at-keyword[34,42|35,42] whitespace[42,43] function[43,48|43,47] ident[48,49] delim[49,50] delim[50,51] left-parenthesis[51,52] ident[52,53] right-parenthesis[53,54] comma[54,55] whitespace[55,56] ident[56,57] delim[57,58] delim[58,59] left-parenthesis[59,60] ident[60,61] right-parenthesis[61,62] right-parenthesis[62,63] semicolon[63,64] whitespace[64,65] end=65
```

## parses: tree

```
Stylesheet[0,65]
  rules[0]: AtRule[0,15] name="unknown" name[1,8]
    prelude[0]: Whitespace[8,9] value=" "
    prelude[1]: Ident[9,10] value="a"
    prelude[2]: Delim[10,11] value="*"
    prelude[3]: Delim[11,12] value="-"
    prelude[4]: SimpleBlock[12,15] value="("
      value: Ident[13,14] value="b"
  rules[1]: AtRule[17,32] name="unknown" name[18,25]
    prelude[0]: Whitespace[25,26] value=" "
    prelude[1]: Ident[26,27] value="a"
    prelude[2]: Delim[27,28] value="*"
    prelude[3]: Delim[28,29] value="+"
    prelude[4]: SimpleBlock[29,32] value="("
      value: Ident[30,31] value="b"
  rules[2]: AtRule[34,63] name="unknown" name[35,42]
    prelude[0]: Whitespace[42,43] value=" "
    prelude[1]: Function[43,63] name="func" name[43,47]
      value[0]: Ident[48,49] value="a"
      value[1]: Delim[49,50] value="*"
      value[2]: Delim[50,51] value="-"
      value[3]: SimpleBlock[51,54] value="("
        value: Ident[52,53] value="b"
      value[4]: Comma[54,55] value=","
      value[5]: Whitespace[55,56] value=" "
      value[6]: Ident[56,57] value="a"
      value[7]: Delim[57,58] value="*"
      value[8]: Delim[58,59] value="+"
      value[9]: SimpleBlock[59,62] value="("
        value: Ident[60,61] value="b"
```

## prints {"mode":"beautify"}: code

```
@unknown a*-(b);
@unknown a*+(b);
@unknown func(a*-(b), a*+(b));

```

## prints {"mode":"minify"}: code

```
@unknown a*-/**/(b);@unknown a*+(b);@unknown func(a*-/**/(b),a*+(b));
```
