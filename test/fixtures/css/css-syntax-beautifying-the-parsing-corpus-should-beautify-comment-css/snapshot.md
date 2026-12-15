## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,14] semicolon[14,15] whitespace[15,16] right-curly-bracket[16,17] ident[17,20] whitespace[20,21] left-curly-bracket[21,22] whitespace[22,23] ident[23,28] colon[28,29] whitespace[29,30] ident[30,35] semicolon[35,36] whitespace[36,37] ident[37,47] colon[47,48] whitespace[48,49] ident[49,52] semicolon[52,53] whitespace[53,54] right-curly-bracket[54,55] ident[55,56] whitespace[56,57] left-curly-bracket[57,58] whitespace[58,59] ident[59,64] colon[64,65] whitespace[65,66] ident[66,71] semicolon[71,72] whitespace[72,73] right-curly-bracket[73,74] at-keyword[74,80|75,80] whitespace[80,81] ident[81,87] whitespace[87,88] left-curly-bracket[88,89] whitespace[89,90] right-curly-bracket[90,91] at-keyword[91,97|92,97] whitespace[97,98] ident[98,104] whitespace[104,105] left-curly-bracket[105,106] whitespace[106,107] right-curly-bracket[107,108] comment[108,117|110,115|108,110]/* comment[117,127|119,125|117,119]/* comment[127,139|129,137|127,129]/* comment[139,150|141,148|139,141]/* delim[150,151] ident[151,152] whitespace[152,153] left-curly-bracket[153,154] whitespace[154,155] ident[155,165] colon[165,166] whitespace[166,167] ident[167,170] semicolon[170,171] whitespace[171,172] right-curly-bracket[172,173] end=173
```

## parses: tree

```
Stylesheet[0,173]
  rules[0]: QualifiedRule[0,17] block[2,17]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,14] name="color" name[4,9] value[11,14]
      value: Ident[11,14] value="red"
  rules[1]: QualifiedRule[17,55] block[21,55]
    prelude[0]: Ident[17,20] value="div"
    prelude[1]: Whitespace[20,21] value=" "
    declarations[0]: Declaration[23,35] name="color" name[23,28] value[30,35]
      value: Ident[30,35] value="black"
    declarations[1]: Declaration[37,52] name="background" name[37,47] value[49,52]
      value: Ident[49,52] value="red"
  rules[2]: QualifiedRule[55,74] block[57,74]
    prelude[0]: Ident[55,56] value="a"
    prelude[1]: Whitespace[56,57] value=" "
    declarations: Declaration[59,71] name="color" name[59,64] value[66,71]
      value: Ident[66,71] value="black"
  rules[3]: AtRule[74,91] name="media" name[75,80] block[88,91]
    prelude[0]: Whitespace[80,81] value=" "
    prelude[1]: Ident[81,87] value="screen"
    prelude[2]: Whitespace[87,88] value=" "
  rules[4]: AtRule[91,108] name="media" name[92,97] block[105,108]
    prelude[0]: Whitespace[97,98] value=" "
    prelude[1]: Ident[98,104] value="screen"
    prelude[2]: Whitespace[104,105] value=" "
  rules[5]: QualifiedRule[150,173] block[153,173]
    prelude[0]: Delim[150,151] value="."
    prelude[1]: Ident[151,152] value="a"
    prelude[2]: Whitespace[152,153] value=" "
    declarations: Declaration[155,170] name="background" name[155,165] value[167,170]
      value: Ident[167,170] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
}
div {
  color: black;
  background: red;
}
a {
  color: black;
}
@media screen {
}
@media screen {
} /*!test*/ /*!te
st*/ /*!te


st*/ /*!te**st*/
.a {
  background: red;
}

```

## prints {"mode":"minify"}: code

```
div{color:#000;background:red}a{color:#000}/*!test*//*!te
st*//*!te


st*//*!te**st*/.a{background:red}
```

## prints {"mode":"copy"}: code

```
a {
color: red;
}div {
color: black;
background: red;
}a {
color: black;
}@media screen {
}@media screen {
}/*!test*//*!te
st*//*!te


st*//*!te**st*/.a {
background: red;
}
```
