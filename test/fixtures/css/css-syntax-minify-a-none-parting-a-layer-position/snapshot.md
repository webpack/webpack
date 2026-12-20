## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] ident[7,12] whitespace[12,13] ident[13,17] whitespace[17,18] ident[18,24] right-curly-bracket[24,25] ident[25,26] left-curly-bracket[26,27] ident[27,31] colon[31,32] percentage[32,35|32,34]integer whitespace[35,36] ident[36,40] whitespace[40,41] percentage[41,44|41,43]integer right-curly-bracket[44,45] ident[45,46] left-curly-bracket[46,47] ident[47,59] colon[59,60] ident[60,63] whitespace[63,64] ident[64,68] whitespace[68,69] ident[69,73] right-curly-bracket[73,74] ident[74,75] left-curly-bracket[75,76] ident[76,86] colon[86,87] dimension[87,91|87,89|89,91]integer whitespace[91,92] ident[92,96] whitespace[96,97] dimension[97,101|97,99|99,101]integer right-curly-bracket[101,102] ident[102,103] left-curly-bracket[103,104] ident[104,108] colon[108,109] ident[109,113] whitespace[113,114] ident[114,119] whitespace[119,120] ident[120,126] right-curly-bracket[126,127] ident[127,128] left-curly-bracket[128,129] ident[129,139] colon[139,140] ident[140,143] whitespace[143,144] ident[144,148] whitespace[148,149] ident[149,154] right-curly-bracket[154,155] whitespace[155,156] end=156
```

## parses: tree

```
Stylesheet[0,156]
  rules[0]: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="mask" name[2,6] value[7,24]
      value[0]: Ident[7,12] value="right"
      value[1]: Whitespace[12,13] value=" "
      value[2]: Ident[13,17] value="none"
      value[3]: Whitespace[17,18] value=" "
      value[4]: Ident[18,24] value="bottom"
  rules[1]: QualifiedRule[25,45] block[26,45]
    prelude: Ident[25,26] value="b"
    declarations: Declaration[27,44] name="mask" name[27,31] value[32,44]
      value[0]: Percentage[32,35] value=50 integer value[32,34]
      value[1]: Whitespace[35,36] value=" "
      value[2]: Ident[36,40] value="none"
      value[3]: Whitespace[40,41] value=" "
      value[4]: Percentage[41,44] value=50 integer value[41,43]
  rules[2]: QualifiedRule[45,74] block[46,74]
    prelude: Ident[45,46] value="c"
    declarations: Declaration[47,73] name="-webkit-mask" name[47,59] value[60,73]
      value[0]: Ident[60,63] value="top"
      value[1]: Whitespace[63,64] value=" "
      value[2]: Ident[64,68] value="none"
      value[3]: Whitespace[68,69] value=" "
      value[4]: Ident[69,73] value="left"
  rules[3]: QualifiedRule[74,102] block[75,102]
    prelude: Ident[74,75] value="d"
    declarations: Declaration[76,101] name="background" name[76,86] value[87,101]
      value[0]: Dimension[87,91] name="px" value=10 integer name[89,91] value[87,89]
      value[1]: Whitespace[91,92] value=" "
      value[2]: Ident[92,96] value="none"
      value[3]: Whitespace[96,97] value=" "
      value[4]: Dimension[97,101] name="px" value=20 integer name[99,101] value[97,99]
  rules[4]: QualifiedRule[102,127] block[103,127]
    prelude: Ident[102,103] value="e"
    declarations: Declaration[104,126] name="mask" name[104,108] value[109,126]
      value[0]: Ident[109,113] value="none"
      value[1]: Whitespace[113,114] value=" "
      value[2]: Ident[114,119] value="right"
      value[3]: Whitespace[119,120] value=" "
      value[4]: Ident[120,126] value="bottom"
  rules[5]: QualifiedRule[127,155] block[128,155]
    prelude: Ident[127,128] value="f"
    declarations: Declaration[129,154] name="background" name[129,139] value[140,154]
      value[0]: Ident[140,143] value="red"
      value[1]: Whitespace[143,144] value=" "
      value[2]: Ident[144,148] value="none"
      value[3]: Whitespace[148,149] value=" "
      value[4]: Ident[149,154] value="right"
```

## prints {"mode":"beautify"}: code

```
a {
  mask: right none bottom;
}
b {
  mask: 50% none 50%;
}
c {
  -webkit-mask: top none left;
}
d {
  background: 10px none 20px;
}
e {
  mask: none right bottom;
}
f {
  background: red none right;
}

```

## prints {"mode":"minify"}: code

```
a{mask:right none bottom}b{mask:50%none 50%}c{-webkit-mask:top none left}d{background:10px none 20px}e{mask:right bottom}f{background:red right}
```

## prints {"mode":"copy"}: code

```
a{mask:right none bottom}b{mask:50% none 50%}c{-webkit-mask:top none left}d{background:10px none 20px}e{mask:none right bottom}f{background:red none right}

```
