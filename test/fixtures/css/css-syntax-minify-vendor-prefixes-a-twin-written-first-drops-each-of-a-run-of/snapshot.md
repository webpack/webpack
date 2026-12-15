## tokenizes: tokens

```
at-keyword[0,18|1,18] whitespace[18,19] ident[19,20] left-curly-bracket[20,21] ident[21,23] left-curly-bracket[23,24] ident[24,31] colon[31,32] number[32,33]integer right-curly-bracket[33,34] right-curly-bracket[34,35] at-keyword[35,53|36,53] whitespace[53,54] ident[54,55] left-curly-bracket[55,56] ident[56,58] left-curly-bracket[58,59] ident[59,66] colon[66,67] number[67,68]integer right-curly-bracket[68,69] right-curly-bracket[69,70] at-keyword[70,80|71,80] whitespace[80,81] ident[81,82] left-curly-bracket[82,83] ident[83,85] left-curly-bracket[85,86] ident[86,93] colon[93,94] number[94,95]integer right-curly-bracket[95,96] right-curly-bracket[96,97] at-keyword[97,107|98,107] whitespace[107,108] ident[108,109] left-curly-bracket[109,110] ident[110,112] left-curly-bracket[112,113] ident[113,120] colon[120,121] number[121,122]integer right-curly-bracket[122,123] right-curly-bracket[123,124] end=124
```

## parses: tree

```
Stylesheet[0,124]
  rules[0]: AtRule[0,35] name="-webkit-keyframes" name[1,18] block[20,35]
    prelude[0]: Whitespace[18,19] value=" "
    prelude[1]: Ident[19,20] value="a"
    rules: QualifiedRule[21,34] block[23,34]
      prelude: Ident[21,23] value="to"
      declarations: Declaration[24,33] name="opacity" name[24,31] value[32,33]
        value: Number[32,33] value=1 integer value[32,33]
  rules[1]: AtRule[35,70] name="-webkit-keyframes" name[36,53] block[55,70]
    prelude[0]: Whitespace[53,54] value=" "
    prelude[1]: Ident[54,55] value="b"
    rules: QualifiedRule[56,69] block[58,69]
      prelude: Ident[56,58] value="to"
      declarations: Declaration[59,68] name="opacity" name[59,66] value[67,68]
        value: Number[67,68] value=0 integer value[67,68]
  rules[2]: AtRule[70,97] name="keyframes" name[71,80] block[82,97]
    prelude[0]: Whitespace[80,81] value=" "
    prelude[1]: Ident[81,82] value="a"
    rules: QualifiedRule[83,96] block[85,96]
      prelude: Ident[83,85] value="to"
      declarations: Declaration[86,95] name="opacity" name[86,93] value[94,95]
        value: Number[94,95] value=1 integer value[94,95]
  rules[3]: AtRule[97,124] name="keyframes" name[98,107] block[109,124]
    prelude[0]: Whitespace[107,108] value=" "
    prelude[1]: Ident[108,109] value="b"
    rules: QualifiedRule[110,123] block[112,123]
      prelude: Ident[110,112] value="to"
      declarations: Declaration[113,122] name="opacity" name[113,120] value[121,122]
        value: Number[121,122] value=0 integer value[121,122]
```

## prints {"mode":"beautify"}: code

```
@-webkit-keyframes a {
  to {
    opacity: 1;
  }
}
@-webkit-keyframes b {
  to {
    opacity: 0;
  }
}
@keyframes a {
  to {
    opacity: 1;
  }
}
@keyframes b {
  to {
    opacity: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
@-webkit-keyframes a{to{opacity:1}}@-webkit-keyframes b{to{opacity:0}}@keyframes a{to{opacity:1}}@keyframes b{to{opacity:0}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130"]}}: code

```
@keyframes a{to{opacity:1}}@keyframes b{to{opacity:0}}
```

## prints {"mode":"copy"}: code

```
@-webkit-keyframes a{to{opacity:1}}@-webkit-keyframes b{to{opacity:0}}@keyframes a{to{opacity:1}}@keyframes b{to{opacity:0}}
```
