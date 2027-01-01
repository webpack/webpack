## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,24] right-parenthesis[24,25] semicolon[25,26] at-keyword[26,39|27,39] whitespace[39,40] ident[40,43] whitespace[43,44] left-parenthesis[44,45] ident[45,50] right-parenthesis[50,51] comma[51,52] ident[52,57] semicolon[57,58] at-keyword[58,74|59,74] whitespace[74,75] colon[75,76] ident[76,79] whitespace[79,80] delim[80,81] ident[81,83] semicolon[83,84] at-keyword[84,100|85,100] whitespace[100,101] colon[101,102] ident[102,105] whitespace[105,106] delim[106,107] ident[107,109] comma[109,110] ident[110,111] semicolon[111,112] at-keyword[112,118|113,118] whitespace[118,119] left-parenthesis[119,120] ident[120,123] right-parenthesis[123,124] left-curly-bracket[124,125] colon[125,126] ident[126,129] whitespace[129,130] ident[130,131] left-curly-bracket[131,132] ident[132,135] colon[135,136] number[136,137]integer right-curly-bracket[137,138] right-curly-bracket[138,139] at-keyword[139,145|140,145] whitespace[145,146] left-parenthesis[146,147] ident[147,150] right-parenthesis[150,151] whitespace[151,152] ident[152,155] whitespace[155,156] left-parenthesis[156,157] ident[157,162] delim[162,163] delim[163,164] dimension[164,167|164,165|165,167]integer right-parenthesis[167,168] left-curly-bracket[168,169] colon[169,170] ident[170,173] left-curly-bracket[173,174] ident[174,177] colon[177,178] dimension[178,181|178,179|179,181]integer right-curly-bracket[181,182] right-curly-bracket[182,183] end=183
```

## parses: tree

```
Stylesheet[0,183]
  rules[0]: AtRule[0,25] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--a"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: SimpleBlock[18,25] value="("
      value: Ident[19,24] value="color"
  rules[1]: AtRule[26,57] name="custom-media" name[27,39]
    prelude[0]: Whitespace[39,40] value=" "
    prelude[1]: Ident[40,43] value="--b"
    prelude[2]: Whitespace[43,44] value=" "
    prelude[3]: SimpleBlock[44,51] value="("
      value: Ident[45,50] value="hover"
    prelude[4]: Comma[51,52] value=","
    prelude[5]: Ident[52,57] value="print"
  rules[2]: AtRule[58,83] name="custom-selector" name[59,74]
    prelude[0]: Whitespace[74,75] value=" "
    prelude[1]: Colon[75,76] value=":"
    prelude[2]: Ident[76,79] value="--x"
    prelude[3]: Whitespace[79,80] value=" "
    prelude[4]: Delim[80,81] value="."
    prelude[5]: Ident[81,83] value="x1"
  rules[3]: AtRule[84,111] name="custom-selector" name[85,100]
    prelude[0]: Whitespace[100,101] value=" "
    prelude[1]: Colon[101,102] value=":"
    prelude[2]: Ident[102,105] value="--y"
    prelude[3]: Whitespace[105,106] value=" "
    prelude[4]: Delim[106,107] value="."
    prelude[5]: Ident[107,109] value="y1"
    prelude[6]: Comma[109,110] value=","
    prelude[7]: Ident[110,111] value="q"
  rules[4]: AtRule[112,139] name="media" name[113,118] block[124,139]
    prelude[0]: Whitespace[118,119] value=" "
    prelude[1]: SimpleBlock[119,124] value="("
      value: Ident[120,123] value="--a"
    rules: QualifiedRule[125,138] block[131,138]
      prelude[0]: Colon[125,126] value=":"
      prelude[1]: Ident[126,129] value="--x"
      prelude[2]: Whitespace[129,130] value=" "
      prelude[3]: Ident[130,131] value="a"
      declarations: Declaration[132,137] name="top" name[132,135] value[136,137]
        value: Number[136,137] value=0 integer value[136,137]
  rules[5]: AtRule[139,183] name="media" name[140,145] block[168,183]
    prelude[0]: Whitespace[145,146] value=" "
    prelude[1]: SimpleBlock[146,151] value="("
      value: Ident[147,150] value="--b"
    prelude[2]: Whitespace[151,152] value=" "
    prelude[3]: Ident[152,155] value="and"
    prelude[4]: Whitespace[155,156] value=" "
    prelude[5]: SimpleBlock[156,168] value="("
      value[0]: Ident[157,162] value="width"
      value[1]: Delim[162,163] value=">"
      value[2]: Delim[163,164] value="="
      value[3]: Dimension[164,167] name="px" value=1 integer name[165,167] value[164,165]
    rules: QualifiedRule[169,182] block[173,182]
      prelude[0]: Colon[169,170] value=":"
      prelude[1]: Ident[170,173] value="--y"
      declarations: Declaration[174,181] name="top" name[174,177] value[178,181]
        value: Dimension[178,181] name="px" value=1 integer name[179,181] value[178,179]
```

## prints {"mode":"beautify"}: code

```
@custom-media --a (color);
@custom-media --b (hover), print;
@custom-selector :--x .x1;
@custom-selector :--y .y1, q;
@media (--a) {
  :--x a {
    top: 0;
  }
}
@media (--b) and (width>=1px) {
  :--y {
    top: 1px;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --a (color);@custom-media --b (hover),print;@custom-selector :--x .x1;@custom-selector :--y .y1,q;@media (--a){:--x a{top:0}}@media (--b) and (width>=1px){:--y{top:1px}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true,"customSelectors":true},"visit":{"fixture":"renameNames"}}: code

```
@media (hover),print{:is(.y1,q) a{top:0}}@media (hover) and (width>=1px),print and (width>=1px){:is(.y1,q){top:1px}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true,"customSelectors":true},"visit":{"fixture":"renameNames"}}: visits

```
--a
color
--b
hover
print
--x
x1
--y
y1
q
--a
--b
--x
--y
a
--b
and
width
--y
```

## prints {"mode":"copy"}: code

```
@custom-media --a (color);@custom-media --b (hover),print;@custom-selector :--x .x1;@custom-selector :--y .y1,q;@media (--a){:--x a{top:0}}@media (--b) and (width>=1px){:--y{top:1px}}
```
