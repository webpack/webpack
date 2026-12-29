## tokenizes: tokens

```
comment[0,44|2,42|0,2]/* whitespace[44,45] delim[45,46] ident[46,58] whitespace[58,59] left-curly-bracket[59,60] whitespace[60,61] ident[61,66] colon[66,67] whitespace[67,68] dimension[68,74|68,69|69,74]integer right-curly-bracket[74,75] whitespace[75,76] delim[76,77] ident[77,96] whitespace[96,97] left-curly-bracket[97,98] whitespace[98,99] ident[99,104] colon[104,105] whitespace[105,106] dimension[106,111|106,107|107,111]integer whitespace[111,112] dimension[112,115|112,113|113,115]integer whitespace[115,116] right-curly-bracket[116,117] whitespace[117,118] delim[118,119] ident[119,127] whitespace[127,128] left-curly-bracket[128,129] whitespace[129,130] ident[130,135] colon[135,136] whitespace[136,137] dimension[137,142|137,140|140,142]number whitespace[142,143] dimension[143,147|143,145|145,147]integer whitespace[147,148] right-curly-bracket[148,149] whitespace[149,150] delim[150,151] ident[151,157] whitespace[157,158] left-curly-bracket[158,159] whitespace[159,160] ident[160,165] colon[165,166] whitespace[166,167] function[167,174|167,173] ident[174,177] right-parenthesis[177,178] whitespace[178,179] ident[179,183] whitespace[183,184] percentage[184,186|184,185]integer whitespace[186,187] function[187,192|187,191] dimension[192,195|192,193|193,195]integer whitespace[195,196] delim[196,197] whitespace[197,198] dimension[198,201|198,199|199,201]integer right-parenthesis[201,202] whitespace[202,203] right-curly-bracket[203,204] whitespace[204,206] comment[206,299|208,297|206,208]/* whitespace[299,300] delim[300,301] ident[301,312] whitespace[312,313] left-curly-bracket[313,314] whitespace[314,315] ident[315,320] colon[320,321] whitespace[321,322] number[322,323]integer whitespace[323,324] number[324,325]integer whitespace[325,326] right-curly-bracket[326,327] whitespace[327,328] delim[328,329] ident[329,341] whitespace[341,342] left-curly-bracket[342,343] whitespace[343,344] ident[344,349] colon[349,350] whitespace[350,351] number[351,352]integer whitespace[352,353] dimension[353,357|353,354|354,357]integer whitespace[357,358] right-curly-bracket[358,359] whitespace[359,360] delim[360,361] ident[361,373] whitespace[373,374] left-curly-bracket[374,375] whitespace[375,376] ident[376,381] colon[381,382] whitespace[382,383] number[383,384]integer whitespace[384,385] ident[385,392] whitespace[392,393] right-curly-bracket[393,394] whitespace[394,395] end=395
```

## parses: tree

```
Stylesheet[44,395]
  rules[0]: QualifiedRule[45,75] block[59,75]
    prelude[0]: Delim[45,46] value="."
    prelude[1]: Ident[46,58] value="escaped-unit"
    prelude[2]: Whitespace[58,59] value=" "
    declarations: Declaration[61,74] name="inset" name[61,66] value[68,74]
      value: Dimension[68,74] name="px" value=1 integer name[69,74] value[68,69]
  rules[1]: QualifiedRule[76,117] block[97,117]
    prelude[0]: Delim[76,77] value="."
    prelude[1]: Ident[77,96] value="escaped-unit-of-two"
    prelude[2]: Whitespace[96,97] value=" "
    declarations: Declaration[99,116] name="inset" name[99,104] value[106,115]
      value[0]: Dimension[106,111] name="px" value=1 integer name[107,111] value[106,107]
      value[1]: Whitespace[111,112] value=" "
      value[2]: Dimension[112,115] name="px" value=2 integer name[113,115] value[112,113]
  rules[2]: QualifiedRule[118,149] block[128,149]
    prelude[0]: Delim[118,119] value="."
    prelude[1]: Ident[119,127] value="exponent"
    prelude[2]: Whitespace[127,128] value=" "
    declarations: Declaration[130,148] name="inset" name[130,135] value[137,147]
      value[0]: Dimension[137,142] name="px" value=1000 name[140,142] value[137,140]
      value[1]: Whitespace[142,143] value=" "
      value[2]: Dimension[143,147] name="px" value=-1 integer name[145,147] value[143,145]
  rules[3]: QualifiedRule[150,204] block[158,204]
    prelude[0]: Delim[150,151] value="."
    prelude[1]: Ident[151,157] value="anchor"
    prelude[2]: Whitespace[157,158] value=" "
    declarations: Declaration[160,203] name="inset" name[160,165] value[167,202]
      value[0]: Function[167,178] name="anchor" name[167,173]
        value: Ident[174,177] value="top"
      value[1]: Whitespace[178,179] value=" "
      value[2]: Ident[179,183] value="auto"
      value[3]: Whitespace[183,184] value=" "
      value[4]: Percentage[184,186] value=5 integer value[184,185]
      value[5]: Whitespace[186,187] value=" "
      value[6]: Function[187,202] name="calc" name[187,191]
        value[0]: Dimension[192,195] name="px" value=1 integer name[193,195] value[192,193]
        value[1]: Whitespace[195,196] value=" "
        value[2]: Delim[196,197] value="+"
        value[3]: Whitespace[197,198] value=" "
        value[4]: Dimension[198,201] name="vw" value=1 integer name[199,201] value[198,199]
  rules[4]: QualifiedRule[300,327] block[313,327]
    prelude[0]: Delim[300,301] value="."
    prelude[1]: Ident[301,312] value="bare-number"
    prelude[2]: Whitespace[312,313] value=" "
    declarations: Declaration[315,326] name="inset" name[315,320] value[322,325]
      value[0]: Number[322,323] value=0 integer value[322,323]
      value[1]: Whitespace[323,324] value=" "
      value[2]: Number[324,325] value=5 integer value[324,325]
  rules[5]: QualifiedRule[328,359] block[342,359]
    prelude[0]: Delim[328,329] value="."
    prelude[1]: Ident[329,341] value="unknown-unit"
    prelude[2]: Whitespace[341,342] value=" "
    declarations: Declaration[344,358] name="inset" name[344,349] value[351,357]
      value[0]: Number[351,352] value=0 integer value[351,352]
      value[1]: Whitespace[352,353] value=" "
      value[2]: Dimension[353,357] name="foo" value=1 integer name[354,357] value[353,354]
  rules[6]: QualifiedRule[360,394] block[374,394]
    prelude[0]: Delim[360,361] value="."
    prelude[1]: Ident[361,373] value="unknown-word"
    prelude[2]: Whitespace[373,374] value=" "
    declarations: Declaration[376,393] name="inset" name[376,381] value[383,392]
      value[0]: Number[383,384] value=0 integer value[383,384]
      value[1]: Whitespace[384,385] value=" "
      value[2]: Ident[385,392] value="unknown"
```

## prints {"mode":"beautify"}: code

```
/* An escaped unit is the unit it spells. */
.escaped-unit {
  inset: 1p\78 ;
}
.escaped-unit-of-two {
  inset: 1\70x 2px;
}
.exponent {
  inset: 1e3px -1px;
}
.anchor {
  inset: anchor(top) auto 5% calc(1px + 1vw);
}

/* Split into longhands, the sides that are read would apply where the shorthand does not. */
.bare-number {
  inset: 0 5;
}
.unknown-unit {
  inset: 0 1foo;
}
.unknown-word {
  inset: 0 unknown;
}

```

## prints {"mode":"minify"}: code

```
.escaped-unit{inset:1p\78 }.escaped-unit-of-two{inset:1\70x 2px}.exponent{inset:1e3px -1px}.anchor{inset:anchor(top)auto 5%calc(1px + 1vw)}.bare-number{inset:0 5}.unknown-unit{inset:0 1foo}.unknown-word{inset:0 unknown}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 70"]}}: code

```
.escaped-unit{top:1p\78;right:1p\78;bottom:1p\78;left:1p\78}.escaped-unit-of-two{top:1\70x;right:2px;bottom:1\70x;left:2px}.exponent{top:1e3px;right:-1px;bottom:1e3px;left:-1px}.anchor{top:anchor(top);right:auto;bottom:5%;left:calc(1px + 1vw)}.bare-number{inset:0 5}.unknown-unit{inset:0 1foo}.unknown-word{inset:0 unknown}
```

## prints {"mode":"copy"}: code

```
/* An escaped unit is the unit it spells. */
.escaped-unit { inset: 1p\78 }
.escaped-unit-of-two { inset: 1\70x 2px }
.exponent { inset: 1e3px -1px }
.anchor { inset: anchor(top) auto 5% calc(1px + 1vw) }

/* Split into longhands, the sides that are read would apply where the shorthand does not. */
.bare-number { inset: 0 5 }
.unknown-unit { inset: 0 1foo }
.unknown-word { inset: 0 unknown }

```
