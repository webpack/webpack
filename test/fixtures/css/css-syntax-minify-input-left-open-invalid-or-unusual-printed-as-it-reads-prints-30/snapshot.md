## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] ident[13,14] whitespace[14,15] ident[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] at-keyword[18,24|19,24] whitespace[24,25] left-parenthesis[25,26] ident[26,29] right-parenthesis[29,30] left-curly-bracket[30,31] colon[31,32] ident[32,35] left-curly-bracket[35,36] ident[36,37] colon[37,38] ident[38,39] right-curly-bracket[39,40] right-curly-bracket[40,41] at-keyword[41,54|42,54] whitespace[54,55] ident[55,58] whitespace[58,59] left-parenthesis[59,60] ident[60,69] colon[69,70] dimension[70,73|70,71|71,73]integer right-parenthesis[73,74] semicolon[74,75] at-keyword[75,91|76,91] whitespace[91,92] colon[92,93] ident[93,97] semicolon[97,98] right-curly-bracket[98,99] end=99
```

## parses: tree

```
Stylesheet[0,99]
  rules: AtRule[0,99] name="media" name[1,6] block[12,99]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    rules[0]: QualifiedRule[13,18] block[16,18]
      prelude[0]: Ident[13,14] value="b"
      prelude[1]: Whitespace[14,15] value=" "
      prelude[2]: Ident[15,16] value="c"
    rules[1]: AtRule[18,41] name="media" name[19,24] block[30,41]
      prelude[0]: Whitespace[24,25] value=" "
      prelude[1]: SimpleBlock[25,30] value="("
        value: Ident[26,29] value="--m"
      rules: QualifiedRule[31,40] block[35,40]
        prelude[0]: Colon[31,32] value=":"
        prelude[1]: Ident[32,35] value="--h"
        declarations: Declaration[36,39] name="b" name[36,37] value[38,39]
          value: Ident[38,39] value="c"
    rules[2]: AtRule[41,74] name="custom-media" name[42,54]
      prelude[0]: Whitespace[54,55] value=" "
      prelude[1]: Ident[55,58] value="--m"
      prelude[2]: Whitespace[58,59] value=" "
      prelude[3]: SimpleBlock[59,74] value="("
        value[0]: Ident[60,69] value="min-width"
        value[1]: Colon[69,70] value=":"
        value[2]: Dimension[70,73] name="px" value=1 integer name[71,73] value[70,71]
    rules[3]: AtRule[75,97] name="custom-selector" name[76,91]
      prelude[0]: Whitespace[91,92] value=" "
      prelude[1]: Colon[92,93] value=":"
      prelude[2]: Ident[93,97] value="--h1"
```

## prints {"mode":"beautify"}: code

```
@media print {
  b c {
  }
  @media (--m) {
    :--h {
      b: c;
    }
  }
  @custom-media --m (min-width: 1px);
  @custom-selector :--h1;
}

```

## prints {"mode":"minify"}: code

```
@media print{@media (--m){:--h{b:c}}@custom-media --m (width>=1px);@custom-selector :--h1}
```

## prints {"environment":{"browsers":["chrome 130"]},"transforms":{"colorFallbacks":false,"lowerUnsupported":false,"rewriteDirSelector":false,"customMedia":true,"customSelectors":true},"mode":"minify"}: code

```
@media print{@media (width>=1px){:--h{b:c}}@custom-selector :--h1}
```

## prints {"mode":"copy"}: code

```
@media print{b c{}@media (--m){:--h{b:c}}@custom-media --m (min-width:1px);@custom-selector :--h1;}
```
