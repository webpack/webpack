## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,14] semicolon[14,15] whitespace[15,16] comment[16,25|18,23|16,18]/* whitespace[25,26] comment[26,35|28,33|26,28]/* whitespace[35,36] right-curly-bracket[36,37] whitespace[37,38] ident[38,39] whitespace[39,40] left-curly-bracket[40,41] whitespace[41,42] ident[42,47] colon[47,48] whitespace[48,49] ident[49,52] semicolon[52,53] whitespace[53,54] comment[54,63|56,61|54,56]/* whitespace[63,64] comment[64,73|66,71|64,66]/* whitespace[73,74] ident[74,77] colon[77,78] whitespace[78,79] number[79,80]integer whitespace[80,81] right-curly-bracket[81,82] whitespace[82,83] ident[83,84] whitespace[84,85] left-curly-bracket[85,86] whitespace[86,87] ident[87,92] colon[92,93] whitespace[93,94] ident[94,97] semicolon[97,98] whitespace[98,99] comment[99,108|101,106|99,101]/* whitespace[108,109] comment[109,118|111,116|109,111]/* whitespace[118,119] comment[119,130|121,128|119,121]/* whitespace[130,131] comment[131,141|133,139|131,133]/* whitespace[141,142] right-curly-bracket[142,143] whitespace[143,144] ident[144,145] whitespace[145,146] left-curly-bracket[146,147] whitespace[147,148] ident[148,153] colon[153,154] whitespace[154,155] ident[155,158] semicolon[158,159] whitespace[159,160] comment[160,169|162,167|160,162]/* whitespace[169,170] comment[170,185|172,183|170,172]/* whitespace[185,186] comment[186,196|188,194|186,188]/* whitespace[196,197] right-curly-bracket[197,198] whitespace[198,199] end=199
```

## parses: tree

```
Stylesheet[0,199]
  rules[0]: QualifiedRule[0,37] block[2,37]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,14] name="color" name[4,9] value[11,14]
      value: Ident[11,14] value="red"
  rules[1]: QualifiedRule[38,82] block[40,82]
    prelude[0]: Ident[38,39] value="b"
    prelude[1]: Whitespace[39,40] value=" "
    declarations[0]: Declaration[42,52] name="color" name[42,47] value[49,52]
      value: Ident[49,52] value="red"
    declarations[1]: Declaration[74,81] name="top" name[74,77] value[79,80]
      value: Number[79,80] value=0 integer value[79,80]
  rules[2]: QualifiedRule[83,143] block[85,143]
    prelude[0]: Ident[83,84] value="c"
    prelude[1]: Whitespace[84,85] value=" "
    declarations: Declaration[87,97] name="color" name[87,92] value[94,97]
      value: Ident[94,97] value="red"
  rules[3]: QualifiedRule[144,198] block[146,198]
    prelude[0]: Ident[144,145] value="d"
    prelude[1]: Whitespace[145,146] value=" "
    declarations: Declaration[148,158] name="color" name[148,153] value[155,158]
      value: Ident[155,158] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red; /* one */ /* two */
}
b {
  color: red; /* one */ /* two */
  top: 0;
}
c {
  color: red; /* one */
  /* two */ /* three */ /* four */
}
d {
  color: red; /* one */ /* two
three */ /* four */
}

```

## prints {"mode":"minify"}: code

```
a{color:red}b{color:red;top:0}c,d{color:red}
```

## prints {"mode":"copy"}: code

```
a { color: red; /* one */ /* two */ }
b { color: red; /* one */ /* two */ top: 0 }
c { color: red; /* one */
/* two */ /* three */ /* four */ }
d { color: red; /* one */ /* two
three */ /* four */ }

```
