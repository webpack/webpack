## tokenizes: tokens

```
at-keyword[0,16|1,16] whitespace[16,17] colon[17,18] ident[18,21] whitespace[21,22] ident[22,24] semicolon[24,25] at-keyword[25,41|26,41] semicolon[41,42] at-keyword[42,58|43,58] whitespace[58,59] colon[59,60] semicolon[60,61] at-keyword[61,77|62,77] whitespace[77,78] ident[78,79] semicolon[79,80] at-keyword[80,96|81,96] whitespace[96,97] colon[97,98] ident[98,101] semicolon[101,102] at-keyword[102,118|103,118] whitespace[118,119] colon[119,120] ident[120,123] whitespace[123,124] colon[124,125] function[125,128|125,127] colon[128,129] ident[129,132] comma[132,133] colon[133,134] ident[134,137] whitespace[137,138] delim[138,139] ident[139,140] right-parenthesis[140,141] colon[141,142] function[142,146|142,145] colon[146,147] ident[147,150] right-parenthesis[150,151] semicolon[151,152] at-keyword[152,168|153,168] whitespace[168,169] colon[169,170] ident[170,173] whitespace[173,174] colon[174,175] ident[175,178] semicolon[178,179] colon[179,180] ident[180,183] left-curly-bracket[183,184] ident[184,187] colon[187,188] number[188,189]integer right-curly-bracket[189,190] colon[190,191] ident[191,194] left-curly-bracket[194,195] ident[195,198] colon[198,199] dimension[199,202|199,200|200,202]integer right-curly-bracket[202,203] colon[203,204] ident[204,207] left-curly-bracket[207,208] ident[208,211] colon[211,212] dimension[212,215|212,213|213,215]integer right-curly-bracket[215,216] colon[216,217] ident[217,220] left-curly-bracket[220,221] ident[221,224] colon[224,225] dimension[225,228|225,226|226,228]integer right-curly-bracket[228,229] end=229
```

## parses: tree

```
Stylesheet[0,229]
  rules[0]: AtRule[0,24] name="custom-selector" name[1,16]
    prelude[0]: Whitespace[16,17] value=" "
    prelude[1]: Colon[17,18] value=":"
    prelude[2]: Ident[18,21] value="--h"
    prelude[3]: Whitespace[21,22] value=" "
    prelude[4]: Ident[22,24] value="h1"
  rules[1]: AtRule[25,41] name="custom-selector" name[26,41]
  rules[2]: AtRule[42,60] name="custom-selector" name[43,58]
    prelude[0]: Whitespace[58,59] value=" "
    prelude[1]: Colon[59,60] value=":"
  rules[3]: AtRule[61,79] name="custom-selector" name[62,77]
    prelude[0]: Whitespace[77,78] value=" "
    prelude[1]: Ident[78,79] value="x"
  rules[4]: AtRule[80,101] name="custom-selector" name[81,96]
    prelude[0]: Whitespace[96,97] value=" "
    prelude[1]: Colon[97,98] value=":"
    prelude[2]: Ident[98,101] value="--e"
  rules[5]: AtRule[102,151] name="custom-selector" name[103,118]
    prelude[0]: Whitespace[118,119] value=" "
    prelude[1]: Colon[119,120] value=":"
    prelude[2]: Ident[120,123] value="--k"
    prelude[3]: Whitespace[123,124] value=" "
    prelude[4]: Colon[124,125] value=":"
    prelude[5]: Function[125,141] name="is" name[125,127]
      value[0]: Colon[128,129] value=":"
      value[1]: Ident[129,132] value="--h"
      value[2]: Comma[132,133] value=","
      value[3]: Colon[133,134] value=":"
      value[4]: Ident[134,137] value="--h"
      value[5]: Whitespace[137,138] value=" "
      value[6]: Delim[138,139] value="."
      value[7]: Ident[139,140] value="b"
    prelude[6]: Colon[141,142] value=":"
    prelude[7]: Function[142,151] name="not" name[142,145]
      value[0]: Colon[146,147] value=":"
      value[1]: Ident[147,150] value="--e"
  rules[6]: AtRule[152,178] name="custom-selector" name[153,168]
    prelude[0]: Whitespace[168,169] value=" "
    prelude[1]: Colon[169,170] value=":"
    prelude[2]: Ident[170,173] value="--c"
    prelude[3]: Whitespace[173,174] value=" "
    prelude[4]: Colon[174,175] value=":"
    prelude[5]: Ident[175,178] value="--c"
  rules[7]: QualifiedRule[179,190] block[183,190]
    prelude[0]: Colon[179,180] value=":"
    prelude[1]: Ident[180,183] value="--k"
    declarations: Declaration[184,189] name="top" name[184,187] value[188,189]
      value: Number[188,189] value=0 integer value[188,189]
  rules[8]: QualifiedRule[190,203] block[194,203]
    prelude[0]: Colon[190,191] value=":"
    prelude[1]: Ident[191,194] value="--e"
    declarations: Declaration[195,202] name="top" name[195,198] value[199,202]
      value: Dimension[199,202] name="px" value=1 integer name[200,202] value[199,200]
  rules[9]: QualifiedRule[203,216] block[207,216]
    prelude[0]: Colon[203,204] value=":"
    prelude[1]: Ident[204,207] value="--c"
    declarations: Declaration[208,215] name="top" name[208,211] value[212,215]
      value: Dimension[212,215] name="px" value=2 integer name[213,215] value[212,213]
  rules[10]: QualifiedRule[216,229] block[220,229]
    prelude[0]: Colon[216,217] value=":"
    prelude[1]: Ident[217,220] value="--h"
    declarations: Declaration[221,228] name="top" name[221,224] value[225,228]
      value: Dimension[225,228] name="px" value=3 integer name[226,228] value[225,226]
```

## prints {"mode":"beautify"}: code

```
@custom-selector :--h h1;
@custom-selector;
@custom-selector :;
@custom-selector x;
@custom-selector :--e;
@custom-selector :--k :is(:--h, :--h .b):not(:--e);
@custom-selector :--c :--c;
:--k {
  top: 0;
}
:--e {
  top: 1px;
}
:--c {
  top: 2px;
}
:--h {
  top: 3px;
}

```

## prints {"mode":"minify"}: code

```
@custom-selector :--h h1;@custom-selector;@custom-selector :;@custom-selector x;@custom-selector :--e;@custom-selector :--k :is(:--h,:--h .b):not(:--e);@custom-selector :--c :--c;:--k{top:0}:--e{top:1px}:--c{top:2px}:--h{top:3px}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true,"customSelectors":true}}: code

```
@custom-selector;@custom-selector :;@custom-selector x;@custom-selector :--e;:is(:is(h1,h1 .b):not(:--e)){top:0}:--e{top:1px}:--c{top:2px}h1{top:3px}
```

## prints {"mode":"minify","transforms":{"customMedia":true,"customSelectors":true}}: code

```
@custom-selector;@custom-selector :;@custom-selector x;@custom-selector :--e;:is(:is(h1,h1 .b):not(:--e)){top:0}:--e{top:1px}:--c{top:2px}h1{top:3px}
```

## prints {"mode":"copy"}: code

```
@custom-selector :--h h1;@custom-selector;@custom-selector :;@custom-selector x;@custom-selector :--e;@custom-selector :--k :is(:--h,:--h .b):not(:--e);@custom-selector :--c :--c;:--k{top:0}:--e{top:1px}:--c{top:2px}:--h{top:3px}
```
