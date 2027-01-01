## tokenizes: tokens

```
at-keyword[0,16|1,16] whitespace[16,17] colon[17,18] ident[18,21] whitespace[21,22] ident[22,24] comma[24,25] delim[25,26] ident[26,27] colon[27,28] ident[28,33] semicolon[33,34] at-keyword[34,50|35,50] whitespace[50,51] colon[51,52] ident[52,55] whitespace[55,56] delim[56,57] ident[57,58] semicolon[58,59] ident[59,60] colon[60,61] function[61,65|61,64] colon[65,66] ident[66,69] right-parenthesis[69,70] left-curly-bracket[70,71] ident[71,74] colon[74,75] number[75,76]integer right-curly-bracket[76,77] ident[77,78] colon[78,79] function[79,82|79,81] colon[82,83] ident[83,86] comma[86,87] ident[87,88] right-parenthesis[88,89] left-curly-bracket[89,90] ident[90,93] colon[93,94] dimension[94,97|94,95|95,97]integer right-curly-bracket[97,98] ident[98,99] colon[99,100] function[100,104|100,103] colon[104,105] ident[105,108] right-parenthesis[108,109] left-curly-bracket[109,110] ident[110,113] colon[113,114] dimension[114,117|114,115|115,117]integer right-curly-bracket[117,118] at-keyword[118,124|119,124] whitespace[124,125] left-parenthesis[125,126] colon[126,127] ident[127,130] right-parenthesis[130,131] whitespace[131,132] ident[132,134] whitespace[134,135] left-parenthesis[135,136] colon[136,137] ident[137,140] right-parenthesis[140,141] left-curly-bracket[141,142] ident[142,143] left-curly-bracket[143,144] ident[144,147] colon[147,148] number[148,149]integer right-curly-bracket[149,150] right-curly-bracket[150,151] delim[151,152] ident[152,153] left-curly-bracket[153,154] delim[154,155] colon[155,156] ident[156,159] left-curly-bracket[159,160] ident[160,163] colon[163,164] dimension[164,167|164,165|165,167]integer right-curly-bracket[167,168] colon[168,169] ident[169,172] whitespace[172,173] delim[173,174] left-curly-bracket[174,175] ident[175,178] colon[178,179] dimension[179,182|179,180|180,182]integer right-curly-bracket[182,183] right-curly-bracket[183,184] end=184
```

## parses: tree

```
Stylesheet[0,184]
  rules[0]: AtRule[0,33] name="custom-selector" name[1,16]
    prelude[0]: Whitespace[16,17] value=" "
    prelude[1]: Colon[17,18] value=":"
    prelude[2]: Ident[18,21] value="--h"
    prelude[3]: Whitespace[21,22] value=" "
    prelude[4]: Ident[22,24] value="h1"
    prelude[5]: Comma[24,25] value=","
    prelude[6]: Delim[25,26] value="."
    prelude[7]: Ident[26,27] value="x"
    prelude[8]: Colon[27,28] value=":"
    prelude[9]: Ident[28,33] value="hover"
  rules[1]: AtRule[34,58] name="custom-selector" name[35,50]
    prelude[0]: Whitespace[50,51] value=" "
    prelude[1]: Colon[51,52] value=":"
    prelude[2]: Ident[52,55] value="--k"
    prelude[3]: Whitespace[55,56] value=" "
    prelude[4]: Delim[56,57] value="."
    prelude[5]: Ident[57,58] value="k"
  rules[2]: QualifiedRule[59,77] block[70,77]
    prelude[0]: Ident[59,60] value="a"
    prelude[1]: Colon[60,61] value=":"
    prelude[2]: Function[61,70] name="not" name[61,64]
      value[0]: Colon[65,66] value=":"
      value[1]: Ident[66,69] value="--h"
    declarations: Declaration[71,76] name="top" name[71,74] value[75,76]
      value: Number[75,76] value=0 integer value[75,76]
  rules[3]: QualifiedRule[77,98] block[89,98]
    prelude[0]: Ident[77,78] value="a"
    prelude[1]: Colon[78,79] value=":"
    prelude[2]: Function[79,89] name="is" name[79,81]
      value[0]: Colon[82,83] value=":"
      value[1]: Ident[83,86] value="--h"
      value[2]: Comma[86,87] value=","
      value[3]: Ident[87,88] value="b"
    declarations: Declaration[90,97] name="top" name[90,93] value[94,97]
      value: Dimension[94,97] name="px" value=1 integer name[95,97] value[94,95]
  rules[4]: QualifiedRule[98,118] block[109,118]
    prelude[0]: Ident[98,99] value="a"
    prelude[1]: Colon[99,100] value=":"
    prelude[2]: Function[100,109] name="not" name[100,103]
      value[0]: Colon[104,105] value=":"
      value[1]: Ident[105,108] value="--k"
    declarations: Declaration[110,117] name="top" name[110,113] value[114,117]
      value: Dimension[114,117] name="px" value=2 integer name[115,117] value[114,115]
  rules[5]: AtRule[118,151] name="scope" name[119,124] block[141,151]
    prelude[0]: Whitespace[124,125] value=" "
    prelude[1]: SimpleBlock[125,131] value="("
      value[0]: Colon[126,127] value=":"
      value[1]: Ident[127,130] value="--h"
    prelude[2]: Whitespace[131,132] value=" "
    prelude[3]: Ident[132,134] value="to"
    prelude[4]: Whitespace[134,135] value=" "
    prelude[5]: SimpleBlock[135,141] value="("
      value[0]: Colon[136,137] value=":"
      value[1]: Ident[137,140] value="--k"
    rules: QualifiedRule[142,150] block[143,150]
      prelude: Ident[142,143] value="i"
      declarations: Declaration[144,149] name="top" name[144,147] value[148,149]
        value: Number[148,149] value=0 integer value[148,149]
  rules[6]: QualifiedRule[151,184] block[153,184]
    prelude[0]: Delim[151,152] value="."
    prelude[1]: Ident[152,153] value="p"
    rules[0]: QualifiedRule[154,168] block[159,168]
      prelude[0]: Delim[154,155] value="&"
      prelude[1]: Colon[155,156] value=":"
      prelude[2]: Ident[156,159] value="--k"
      declarations: Declaration[160,167] name="top" name[160,163] value[164,167]
        value: Dimension[164,167] name="px" value=3 integer name[165,167] value[164,165]
    rules[1]: QualifiedRule[168,183] block[174,183]
      prelude[0]: Colon[168,169] value=":"
      prelude[1]: Ident[169,172] value="--h"
      prelude[2]: Whitespace[172,173] value=" "
      prelude[3]: Delim[173,174] value="&"
      declarations: Declaration[175,182] name="top" name[175,178] value[179,182]
        value: Dimension[179,182] name="px" value=4 integer name[180,182] value[179,180]
```

## prints {"mode":"beautify"}: code

```
@custom-selector :--h h1, .x:hover;
@custom-selector :--k .k;
a:not(:--h) {
  top: 0;
}
a:is(:--h, b) {
  top: 1px;
}
a:not(:--k) {
  top: 2px;
}
@scope (:--h) to (:--k) {
  i {
    top: 0;
  }
}
.p {
  &:--k {
    top: 3px;
  }
  :--h & {
    top: 4px;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-selector :--h h1,.x:hover;@custom-selector :--k .k;a:not(:--h){top:0}a:is(:--h,b){top:1px}a:not(:--k){top:2px}@scope(:--h) to (:--k){i{top:0}}.p{&:--k{top:3px}:--h &{top:4px}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true,"customSelectors":true}}: code

```
a:not(:is(h1,.x:hover)){top:0}a:is(:is(h1,.x:hover),b){top:1px}a:not(.k){top:2px}@scope(:is(h1,.x:hover)) to (:is(.k)){i{top:0}}.p{&.k{top:3px}:is(h1,.x:hover) &{top:4px}}
```

## prints {"mode":"minify","transforms":{"customMedia":true,"customSelectors":true}}: code

```
a:not(:is(h1,.x:hover)){top:0}a:is(:is(h1,.x:hover),b){top:1px}a:not(.k){top:2px}@scope(:is(h1,.x:hover)) to (:is(.k)){i{top:0}}.p{&.k{top:3px}:is(h1,.x:hover) &{top:4px}}
```

## prints {"mode":"copy"}: code

```
@custom-selector :--h h1,.x:hover;@custom-selector :--k .k;a:not(:--h){top:0}a:is(:--h,b){top:1px}a:not(:--k){top:2px}@scope (:--h) to (:--k){i{top:0}}.p{&:--k{top:3px}:--h &{top:4px}}
```
