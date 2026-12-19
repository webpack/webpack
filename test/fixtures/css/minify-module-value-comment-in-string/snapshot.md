## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] semicolon[11,12] ident[12,24] colon[24,25] ident[25,28] right-curly-bracket[28,29] ident[29,30] left-curly-bracket[30,31] ident[31,38] colon[38,39] string[39,44|40,43] right-curly-bracket[44,45] ident[45,46] left-curly-bracket[46,47] ident[47,54] colon[54,55] string[55,60|56,59] right-curly-bracket[60,61] comment[61,68|63,66|61,63]/* colon[68,69] function[69,76|69,75] string[76,79|77,78] right-parenthesis[79,80] left-curly-bracket[80,81] ident[81,84] colon[84,85] ident[85,91] right-curly-bracket[91,92] ident[92,93] left-curly-bracket[93,94] ident[94,101] colon[101,102] string[102,107|103,106] right-curly-bracket[107,108] ident[108,109] left-curly-bracket[109,110] ident[110,117] colon[117,118] string[118,123|119,122] right-curly-bracket[123,124] whitespace[124,125] colon[125,126] comment[126,132|128,130|126,128]/* function[132,139|132,138] string[139,142|140,141] right-parenthesis[142,143] left-curly-bracket[143,144] ident[144,147] colon[147,148] ident[148,154] right-curly-bracket[154,155] whitespace[155,156] end=156
```

## parses: tree

```
Stylesheet[0,156]
  rules[0]: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="b"
    declarations[0]: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="Red"
    declarations[1]: Declaration[12,28] name="border-color" name[12,24] value[25,28]
      value: Ident[25,28] value="RED"
  rules[1]: QualifiedRule[29,45] block[30,45]
    prelude: Ident[29,30] value="a"
    declarations: Declaration[31,44] name="content" name[31,38] value[39,44]
      value: String[39,44] value=":/*" value[40,43]
  rules[2]: QualifiedRule[45,61] block[46,61]
    prelude: Ident[45,46] value="c"
    declarations: Declaration[47,60] name="content" name[47,54] value[55,60]
      value: String[55,60] value=":/*" value[56,59]
  rules[3]: QualifiedRule[68,92] block[80,92]
    prelude[0]: Colon[68,69] value=":"
    prelude[1]: Function[69,80] name="import" name[69,75]
      value: String[76,79] value="x" value[77,78]
    declarations: Declaration[81,91] name="Red" name[81,84] value[85,91]
      value: Ident[85,91] value="remote"
  rules[4]: QualifiedRule[92,108] block[93,108]
    prelude: Ident[92,93] value="d"
    declarations: Declaration[94,107] name="content" name[94,101] value[102,107]
      value: String[102,107] value=":/*" value[103,106]
  rules[5]: QualifiedRule[108,124] block[109,124]
    prelude: Ident[108,109] value="e"
    declarations: Declaration[110,123] name="content" name[110,117] value[118,123]
      value: String[118,123] value=":/*" value[119,122]
  rules[6]: QualifiedRule[125,155] block[143,155]
    prelude[0]: Colon[125,126] value=":"
    prelude[1]: Function[132,143] name="import" name[132,138]
      value: String[139,142] value="y" value[140,141]
    declarations: Declaration[144,154] name="RED" name[144,147] value[148,154]
      value: Ident[148,154] value="remote"
```

## prints {"mode":"beautify"}: code

```
b {
  color: Red;
  border-color: RED;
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
:/*//*/import("y") {
  RED: remote;
}

```

## prints {"mode":"minify"}: code

```
b{color:Red;border-color:RED}a,c{content:":/*"}:import("x"){Red:remote}d,e{content:":/*"}:import("y"){RED:remote}
```

## prints {"mode":"copy"}: code

```
b{color:Red;border-color:RED}a{content:":/*"}c{content:":/*"}/* x */:import("x"){Red:remote}d{content:":/*"}e{content:":/*"}
:/*//*/import("y"){RED:remote}

```
