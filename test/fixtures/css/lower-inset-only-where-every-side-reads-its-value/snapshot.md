## tokenizes: tokens

```
comment[0,44|2,42|0,2]/* whitespace[44,45] delim[45,46] ident[46,58] whitespace[58,59] left-curly-bracket[59,60] whitespace[60,61] ident[61,66] colon[66,67] whitespace[67,68] dimension[68,74|68,69|69,74]integer right-curly-bracket[74,75] whitespace[75,76] delim[76,77] ident[77,96] whitespace[96,97] left-curly-bracket[97,98] whitespace[98,99] ident[99,104] colon[104,105] whitespace[105,106] dimension[106,111|106,107|107,111]integer whitespace[111,112] dimension[112,115|112,113|113,115]integer whitespace[115,116] right-curly-bracket[116,117] whitespace[117,118] delim[118,119] ident[119,127] whitespace[127,128] left-curly-bracket[128,129] whitespace[129,130] ident[130,135] colon[135,136] whitespace[136,137] dimension[137,142|137,140|140,142]number whitespace[142,143] dimension[143,147|143,145|145,147]integer whitespace[147,148] right-curly-bracket[148,149] whitespace[149,150] delim[150,151] ident[151,155] whitespace[155,156] left-curly-bracket[156,157] whitespace[157,158] ident[158,163] colon[163,164] whitespace[164,165] number[165,166]integer whitespace[166,167] ident[167,171] whitespace[171,172] percentage[172,174|172,173]integer whitespace[174,175] function[175,180|175,179] dimension[180,183|180,181|181,183]integer whitespace[183,184] delim[184,185] whitespace[185,186] dimension[186,189|186,187|187,189]integer right-parenthesis[189,190] whitespace[190,191] right-curly-bracket[191,192] whitespace[192,194] comment[194,287|196,285|194,196]/* whitespace[287,288] delim[288,289] ident[289,300] whitespace[300,301] left-curly-bracket[301,302] whitespace[302,303] ident[303,308] colon[308,309] whitespace[309,310] number[310,311]integer whitespace[311,312] number[312,313]integer whitespace[313,314] right-curly-bracket[314,315] whitespace[315,316] delim[316,317] ident[317,329] whitespace[329,330] left-curly-bracket[330,331] whitespace[331,332] ident[332,337] colon[337,338] whitespace[338,339] number[339,340]integer whitespace[340,341] dimension[341,345|341,342|342,345]integer whitespace[345,346] right-curly-bracket[346,347] whitespace[347,348] delim[348,349] ident[349,361] whitespace[361,362] left-curly-bracket[362,363] whitespace[363,364] ident[364,369] colon[369,370] whitespace[370,371] number[371,372]integer whitespace[372,373] ident[373,380] whitespace[380,381] right-curly-bracket[381,382] whitespace[382,384] comment[384,441|386,439|384,386]/* whitespace[441,442] delim[442,443] ident[443,449] whitespace[449,450] left-curly-bracket[450,451] whitespace[451,452] ident[452,457] colon[457,458] whitespace[458,459] function[459,466|459,465] ident[466,469] right-parenthesis[469,470] whitespace[470,471] ident[471,475] whitespace[475,476] percentage[476,478|476,477]integer whitespace[478,479] number[479,480]integer whitespace[480,481] right-curly-bracket[481,482] whitespace[482,483] delim[483,484] ident[484,498] whitespace[498,499] left-curly-bracket[499,500] whitespace[500,501] ident[501,506] colon[506,507] whitespace[507,508] number[508,509]integer whitespace[509,510] function[510,515|510,514] function[515,527|515,526] ident[527,532] right-parenthesis[532,533] whitespace[533,534] delim[534,535] whitespace[535,536] dimension[536,539|536,537|537,539]integer right-parenthesis[539,540] whitespace[540,541] right-curly-bracket[541,542] whitespace[542,543] delim[543,544] ident[544,558] whitespace[558,559] left-curly-bracket[559,560] whitespace[560,561] ident[561,566] colon[566,567] whitespace[567,568] function[568,577|568,576] ident[577,580] right-parenthesis[580,581] whitespace[581,582] ident[582,586] whitespace[586,587] percentage[587,589|587,588]integer whitespace[589,590] number[590,591]integer whitespace[591,592] right-curly-bracket[592,593] whitespace[593,594] end=594
```

## parses: tree

```
Stylesheet[44,594]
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
  rules[3]: QualifiedRule[150,192] block[156,192]
    prelude[0]: Delim[150,151] value="."
    prelude[1]: Ident[151,155] value="math"
    prelude[2]: Whitespace[155,156] value=" "
    declarations: Declaration[158,191] name="inset" name[158,163] value[165,190]
      value[0]: Number[165,166] value=0 integer value[165,166]
      value[1]: Whitespace[166,167] value=" "
      value[2]: Ident[167,171] value="auto"
      value[3]: Whitespace[171,172] value=" "
      value[4]: Percentage[172,174] value=5 integer value[172,173]
      value[5]: Whitespace[174,175] value=" "
      value[6]: Function[175,190] name="calc" name[175,179]
        value[0]: Dimension[180,183] name="px" value=1 integer name[181,183] value[180,181]
        value[1]: Whitespace[183,184] value=" "
        value[2]: Delim[184,185] value="+"
        value[3]: Whitespace[185,186] value=" "
        value[4]: Dimension[186,189] name="vw" value=1 integer name[187,189] value[186,187]
  rules[4]: QualifiedRule[288,315] block[301,315]
    prelude[0]: Delim[288,289] value="."
    prelude[1]: Ident[289,300] value="bare-number"
    prelude[2]: Whitespace[300,301] value=" "
    declarations: Declaration[303,314] name="inset" name[303,308] value[310,313]
      value[0]: Number[310,311] value=0 integer value[310,311]
      value[1]: Whitespace[311,312] value=" "
      value[2]: Number[312,313] value=5 integer value[312,313]
  rules[5]: QualifiedRule[316,347] block[330,347]
    prelude[0]: Delim[316,317] value="."
    prelude[1]: Ident[317,329] value="unknown-unit"
    prelude[2]: Whitespace[329,330] value=" "
    declarations: Declaration[332,346] name="inset" name[332,337] value[339,345]
      value[0]: Number[339,340] value=0 integer value[339,340]
      value[1]: Whitespace[340,341] value=" "
      value[2]: Dimension[341,345] name="foo" value=1 integer name[342,345] value[341,342]
  rules[6]: QualifiedRule[348,382] block[362,382]
    prelude[0]: Delim[348,349] value="."
    prelude[1]: Ident[349,361] value="unknown-word"
    prelude[2]: Whitespace[361,362] value=" "
    declarations: Declaration[364,381] name="inset" name[364,369] value[371,380]
      value[0]: Number[371,372] value=0 integer value[371,372]
      value[1]: Whitespace[372,373] value=" "
      value[2]: Ident[373,380] value="unknown"
  rules[7]: QualifiedRule[442,482] block[450,482]
    prelude[0]: Delim[442,443] value="."
    prelude[1]: Ident[443,449] value="anchor"
    prelude[2]: Whitespace[449,450] value=" "
    declarations: Declaration[452,481] name="inset" name[452,457] value[459,480]
      value[0]: Function[459,470] name="anchor" name[459,465]
        value: Ident[466,469] value="top"
      value[1]: Whitespace[470,471] value=" "
      value[2]: Ident[471,475] value="auto"
      value[3]: Whitespace[475,476] value=" "
      value[4]: Percentage[476,478] value=5 integer value[476,477]
      value[5]: Whitespace[478,479] value=" "
      value[6]: Number[479,480] value=0 integer value[479,480]
  rules[8]: QualifiedRule[483,542] block[499,542]
    prelude[0]: Delim[483,484] value="."
    prelude[1]: Ident[484,498] value="anchor-in-math"
    prelude[2]: Whitespace[498,499] value=" "
    declarations: Declaration[501,541] name="inset" name[501,506] value[508,540]
      value[0]: Number[508,509] value=0 integer value[508,509]
      value[1]: Whitespace[509,510] value=" "
      value[2]: Function[510,540] name="calc" name[510,514]
        value[0]: Function[515,533] name="anchor-size" name[515,526]
          value: Ident[527,532] value="width"
        value[1]: Whitespace[533,534] value=" "
        value[2]: Delim[534,535] value="+"
        value[3]: Whitespace[535,536] value=" "
        value[4]: Dimension[536,539] name="px" value=1 integer name[537,539] value[536,537]
  rules[9]: QualifiedRule[543,593] block[559,593]
    prelude[0]: Delim[543,544] value="."
    prelude[1]: Ident[544,558] value="anchor-escaped"
    prelude[2]: Whitespace[558,559] value=" "
    declarations: Declaration[561,592] name="inset" name[561,566] value[568,591]
      value[0]: Function[568,581] name="anchor" name[568,576]
        value: Ident[577,580] value="top"
      value[1]: Whitespace[581,582] value=" "
      value[2]: Ident[582,586] value="auto"
      value[3]: Whitespace[586,587] value=" "
      value[4]: Percentage[587,589] value=5 integer value[587,588]
      value[5]: Whitespace[589,590] value=" "
      value[6]: Number[590,591] value=0 integer value[590,591]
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
.math {
  inset: 0 auto 5% calc(1px + 1vw);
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

/* A target reading an anchor reads the shorthand too. */
.anchor {
  inset: anchor(top) auto 5% 0;
}
.anchor-in-math {
  inset: 0 calc(anchor-size(width) + 1px);
}
.anchor-escaped {
  inset: \61nchor(top) auto 5% 0;
}

```

## prints {"mode":"minify"}: code

```
.escaped-unit{inset:1p\78 }.escaped-unit-of-two{inset:1\70x 2px}.exponent{inset:1e3px -1px}.math{inset:0 auto 5%calc(1px + 1vw)}.bare-number{inset:0 5}.unknown-unit{inset:0 1foo}.unknown-word{inset:0 unknown}.anchor{inset:anchor(top)auto 5%0}.anchor-in-math{inset:0 calc(anchor-size(width) + 1px)}.anchor-escaped{inset:anchor(top)auto 5%0}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 70"]}}: code

```
.escaped-unit{top:1p\78;right:1p\78;bottom:1p\78;left:1p\78}.escaped-unit-of-two{top:1\70x;right:2px;bottom:1\70x;left:2px}.exponent{top:1e3px;right:-1px;bottom:1e3px;left:-1px}.math{top:0;right:auto;bottom:5%;left:calc(1px + 1vw)}.bare-number{inset:0 5}.unknown-unit{inset:0 1foo}.unknown-word{inset:0 unknown}.anchor{inset:anchor(top)auto 5%0}.anchor-in-math{inset:0 calc(anchor-size(width) + 1px)}.anchor-escaped{inset:anchor(top)auto 5%0}
```

## prints {"mode":"copy"}: code

```
/* An escaped unit is the unit it spells. */
.escaped-unit { inset: 1p\78 }
.escaped-unit-of-two { inset: 1\70x 2px }
.exponent { inset: 1e3px -1px }
.math { inset: 0 auto 5% calc(1px + 1vw) }

/* Split into longhands, the sides that are read would apply where the shorthand does not. */
.bare-number { inset: 0 5 }
.unknown-unit { inset: 0 1foo }
.unknown-word { inset: 0 unknown }

/* A target reading an anchor reads the shorthand too. */
.anchor { inset: anchor(top) auto 5% 0 }
.anchor-in-math { inset: 0 calc(anchor-size(width) + 1px) }
.anchor-escaped { inset: \61nchor(top) auto 5% 0 }

```

## prints {"mode":"minify","environment":{"browsers":["chrome 70"]},"transforms":{"rewriteEscapes":false}}: code

```
.escaped-unit{top:1p\78;right:1p\78;bottom:1p\78;left:1p\78}.escaped-unit-of-two{top:1\70x;right:2px;bottom:1\70x;left:2px}.exponent{top:1e3px;right:-1px;bottom:1e3px;left:-1px}.math{top:0;right:auto;bottom:5%;left:calc(1px + 1vw)}.bare-number{inset:0 5}.unknown-unit{inset:0 1foo}.unknown-word{inset:0 unknown}.anchor{inset:anchor(top)auto 5%0}.anchor-in-math{inset:0 calc(anchor-size(width) + 1px)}.anchor-escaped{inset:\61nchor(top)auto 5%0}
```
