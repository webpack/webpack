## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] at-keyword[9,15|10,15] whitespace[15,16] ident[16,21] left-curly-bracket[21,22] at-keyword[22,31|23,31] whitespace[31,32] left-parenthesis[32,33] ident[33,38] colon[38,39] ident[39,42] right-parenthesis[42,43] left-curly-bracket[43,44] delim[44,45] ident[45,46] left-curly-bracket[46,47] ident[47,53] colon[53,54] number[54,55]integer right-curly-bracket[55,56] right-curly-bracket[56,57] right-curly-bracket[57,58] delim[58,59] ident[59,60] left-curly-bracket[60,61] ident[61,66] colon[66,67] ident[67,71] right-curly-bracket[71,72] at-keyword[72,78|73,78] whitespace[78,79] ident[79,84] left-curly-bracket[84,85] at-keyword[85,94|86,94] whitespace[94,95] left-parenthesis[95,96] ident[96,101] colon[101,102] ident[102,105] right-parenthesis[105,106] left-curly-bracket[106,107] delim[107,108] ident[108,109] left-curly-bracket[109,110] ident[110,116] colon[116,117] dimension[117,120|117,118|118,120]integer right-curly-bracket[120,121] right-curly-bracket[121,122] right-curly-bracket[122,123] right-curly-bracket[123,124] end=124
```

## parses: tree

```
Stylesheet[0,124]
  rules: AtRule[0,124] name="layer" name[1,6] block[8,124]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="w"
    rules[0]: AtRule[9,58] name="media" name[10,15] block[21,58]
      prelude[0]: Whitespace[15,16] value=" "
      prelude[1]: Ident[16,21] value="print"
      rules: AtRule[22,57] name="supports" name[23,31] block[43,57]
        prelude[0]: Whitespace[31,32] value=" "
        prelude[1]: SimpleBlock[32,43] value="("
          value[0]: Ident[33,38] value="color"
          value[1]: Colon[38,39] value=":"
          value[2]: Ident[39,42] value="red"
        rules: QualifiedRule[44,56] block[46,56]
          prelude[0]: Delim[44,45] value="."
          prelude[1]: Ident[45,46] value="b"
          declarations: Declaration[47,55] name="margin" name[47,53] value[54,55]
            value: Number[54,55] value=0 integer value[54,55]
    rules[1]: QualifiedRule[58,72] block[60,72]
      prelude[0]: Delim[58,59] value="."
      prelude[1]: Ident[59,60] value="c"
      declarations: Declaration[61,71] name="color" name[61,66] value[67,71]
        value: Ident[67,71] value="blue"
    rules[2]: AtRule[72,123] name="media" name[73,78] block[84,123]
      prelude[0]: Whitespace[78,79] value=" "
      prelude[1]: Ident[79,84] value="print"
      rules: AtRule[85,122] name="supports" name[86,94] block[106,122]
        prelude[0]: Whitespace[94,95] value=" "
        prelude[1]: SimpleBlock[95,106] value="("
          value[0]: Ident[96,101] value="color"
          value[1]: Colon[101,102] value=":"
          value[2]: Ident[102,105] value="red"
        rules: QualifiedRule[107,121] block[109,121]
          prelude[0]: Delim[107,108] value="."
          prelude[1]: Ident[108,109] value="d"
          declarations: Declaration[110,120] name="margin" name[110,116] value[117,120]
            value: Dimension[117,120] name="px" value=2 integer name[118,120] value[117,118]
```

## prints {"mode":"beautify"}: code

```
@layer w {
  @media print {
    @supports (color: red) {
      .b {
        margin: 0;
      }
    }
  }
  .c {
    color: blue;
  }
  @media print {
    @supports (color: red) {
      .d {
        margin: 2px;
      }
    }
  }
}

```

## prints {"mode":"minify"}: code

```
@layer w{@media print{@supports(color:red){.b{margin:0}}}.c{color:blue}@media print{@supports(color:red){.d{margin:2px}}}}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
@layer w{@media print{@supports(color:red){.b{margin:0}}}.c{color:blue}@media print{@supports(color:red){.d{margin:2px}}}}
```

## prints {"mode":"copy"}: code

```
@layer w{@media print{@supports (color:red){.b{margin:0}}}.c{color:blue}@media print{@supports (color:red){.d{margin:2px}}}}
```
