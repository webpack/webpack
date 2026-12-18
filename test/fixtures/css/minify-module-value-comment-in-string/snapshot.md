## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] right-curly-bracket[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,21] colon[21,22] string[22,27|23,26] right-curly-bracket[27,28] ident[28,29] left-curly-bracket[29,30] ident[30,37] colon[37,38] string[38,43|39,42] right-curly-bracket[43,44] comment[44,51|46,49|44,46]/* colon[51,52] function[52,59|52,58] string[59,62|60,61] right-parenthesis[62,63] left-curly-bracket[63,64] ident[64,67] colon[67,68] ident[68,74] right-curly-bracket[74,75] ident[75,76] left-curly-bracket[76,77] ident[77,84] colon[84,85] string[85,90|86,89] right-curly-bracket[90,91] ident[91,92] left-curly-bracket[92,93] ident[93,100] colon[100,101] string[101,106|102,105] right-curly-bracket[106,107] whitespace[107,108] end=108
```

## parses: tree

```
Stylesheet[0,108]
  rules[0]: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="b"
    declarations: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="Red"
  rules[1]: QualifiedRule[12,28] block[13,28]
    prelude: Ident[12,13] value="a"
    declarations: Declaration[14,27] name="content" name[14,21] value[22,27]
      value: String[22,27] value=":/*" value[23,26]
  rules[2]: QualifiedRule[28,44] block[29,44]
    prelude: Ident[28,29] value="c"
    declarations: Declaration[30,43] name="content" name[30,37] value[38,43]
      value: String[38,43] value=":/*" value[39,42]
  rules[3]: QualifiedRule[51,75] block[63,75]
    prelude[0]: Colon[51,52] value=":"
    prelude[1]: Function[52,63] name="import" name[52,58]
      value: String[59,62] value="x" value[60,61]
    declarations: Declaration[64,74] name="Red" name[64,67] value[68,74]
      value: Ident[68,74] value="remote"
  rules[4]: QualifiedRule[75,91] block[76,91]
    prelude: Ident[75,76] value="d"
    declarations: Declaration[77,90] name="content" name[77,84] value[85,90]
      value: String[85,90] value=":/*" value[86,89]
  rules[5]: QualifiedRule[91,107] block[92,107]
    prelude: Ident[91,92] value="e"
    declarations: Declaration[93,106] name="content" name[93,100] value[101,106]
      value: String[101,106] value=":/*" value[102,105]
```

## prints {"mode":"beautify"}: code

```
b {
  color: Red;
}
a {
  content: ":/*";
}
c {
  content: ":/*";
} /* x */
:import("x") {
  Red: remote;
}
d {
  content: ":/*";
}
e {
  content: ":/*";
}

```

## prints {"mode":"minify"}: code

```
b{color:Red}a,c{content:":/*"}:import("x"){Red:remote}d,e{content:":/*"}
```

## prints {"mode":"copy"}: code

```
b{color:Red}a{content:":/*"}c{content:":/*"}/* x */:import("x"){Red:remote}d{content:":/*"}e{content:":/*"}

```
