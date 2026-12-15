## tokenizes: tokens

```
comment[0,66|2,64|0,2]/* whitespace[66,67] ident[67,72] colon[72,73] colon[73,74] ident[74,84] whitespace[84,85] left-curly-bracket[85,86] whitespace[86,88] ident[88,95] colon[95,96] whitespace[96,97] ident[97,101] semicolon[101,102] whitespace[102,103] right-curly-bracket[103,104] whitespace[104,105] ident[105,110] colon[110,111] ident[111,132] whitespace[132,133] left-curly-bracket[133,134] whitespace[134,136] ident[136,141] colon[141,142] whitespace[142,143] ident[143,146] semicolon[146,147] whitespace[147,148] right-curly-bracket[148,149] whitespace[149,151] comment[151,183|153,181|151,153]/* whitespace[183,184] delim[184,185] ident[185,195] whitespace[195,196] colon[196,197] ident[197,208] whitespace[208,209] left-curly-bracket[209,210] whitespace[210,212] ident[212,224] colon[224,225] whitespace[225,226] dimension[226,233|226,231|231,233]number semicolon[233,234] whitespace[234,235] right-curly-bracket[235,236] whitespace[236,238] comment[238,301|240,299|238,240]/* whitespace[301,302] ident[302,307] colon[307,308] colon[308,309] ident[309,329] whitespace[329,330] left-curly-bracket[330,331] whitespace[331,333] ident[333,338] colon[338,339] whitespace[339,340] dimension[340,343|340,341|341,343]integer semicolon[343,344] whitespace[344,345] right-curly-bracket[345,346] whitespace[346,347] ident[347,352] colon[352,353] colon[353,354] ident[354,370] whitespace[370,371] left-curly-bracket[371,372] whitespace[372,374] ident[374,379] colon[379,380] whitespace[380,381] dimension[381,384|381,382|382,384]integer semicolon[384,385] whitespace[385,386] right-curly-bracket[386,387] whitespace[387,389] comment[389,521|391,519|389,391]/* whitespace[521,522] delim[522,523] ident[523,527] comma[527,528] whitespace[528,529] ident[529,534] colon[534,535] colon[535,536] ident[536,545] whitespace[545,546] left-curly-bracket[546,547] whitespace[547,549] ident[549,554] colon[554,555] whitespace[555,556] ident[556,561] semicolon[561,562] whitespace[562,563] right-curly-bracket[563,564] whitespace[564,566] comment[566,686|568,684|566,568]/* whitespace[686,687] delim[687,688] ident[688,697] colon[697,698] function[698,701|698,700] delim[701,702] ident[702,703] comma[703,704] whitespace[704,705] ident[705,710] colon[710,711] colon[711,712] ident[712,721] right-parenthesis[721,722] whitespace[722,723] left-curly-bracket[723,724] whitespace[724,726] ident[726,731] colon[731,732] whitespace[732,733] ident[733,737] semicolon[737,738] whitespace[738,739] right-curly-bracket[739,740] whitespace[740,742] delim[742,743] ident[743,748] whitespace[748,749] left-curly-bracket[749,750] whitespace[750,752] ident[752,757] colon[757,758] whitespace[758,759] ident[759,763] semicolon[763,764] whitespace[764,765] right-curly-bracket[765,766] whitespace[766,767] end=767
```

## parses: tree

```
Stylesheet[66,767]
  rules[0]: QualifiedRule[67,104] block[85,104]
    prelude[0]: Ident[67,72] value="input"
    prelude[1]: Colon[72,73] value=":"
    prelude[2]: Colon[73,74] value=":"
    prelude[3]: Ident[74,84] value="-ms-expand"
    prelude[4]: Whitespace[84,85] value=" "
    declarations: Declaration[88,101] name="display" name[88,95] value[97,101]
      value: Ident[97,101] value="none"
  rules[1]: QualifiedRule[105,149] block[133,149]
    prelude[0]: Ident[105,110] value="input"
    prelude[1]: Colon[110,111] value=":"
    prelude[2]: Ident[111,132] value="-ms-input-placeholder"
    prelude[3]: Whitespace[132,133] value=" "
    declarations: Declaration[136,146] name="color" name[136,141] value[143,146]
      value: Ident[143,146] value="red"
  rules[2]: QualifiedRule[184,236] block[209,236]
    prelude[0]: Delim[184,185] value="."
    prelude[1]: Ident[185,195] value="opera-only"
    prelude[2]: Whitespace[195,196] value=" "
    prelude[3]: Colon[196,197] value=":"
    prelude[4]: Ident[197,208] value="-o-prefocus"
    prelude[5]: Whitespace[208,209] value=" "
    declarations: Declaration[212,233] name="word-spacing" name[212,224] value[226,233]
      value: Dimension[226,233] name="em" value=-0.43 name[231,233] value[226,231]
  rules[3]: QualifiedRule[302,346] block[330,346]
    prelude[0]: Ident[302,307] value="input"
    prelude[1]: Colon[307,308] value=":"
    prelude[2]: Colon[308,309] value=":"
    prelude[3]: Ident[309,329] value="-webkit-slider-thumb"
    prelude[4]: Whitespace[329,330] value=" "
    declarations: Declaration[333,343] name="width" name[333,338] value[340,343]
      value: Dimension[340,343] name="px" value=1 integer name[341,343] value[340,341]
  rules[4]: QualifiedRule[347,387] block[371,387]
    prelude[0]: Ident[347,352] value="input"
    prelude[1]: Colon[352,353] value=":"
    prelude[2]: Colon[353,354] value=":"
    prelude[3]: Ident[354,370] value="-moz-range-thumb"
    prelude[4]: Whitespace[370,371] value=" "
    declarations: Declaration[374,384] name="width" name[374,379] value[381,384]
      value: Dimension[381,384] name="px" value=2 integer name[382,384] value[381,382]
  rules[5]: QualifiedRule[522,564] block[546,564]
    prelude[0]: Delim[522,523] value="."
    prelude[1]: Ident[523,527] value="kept"
    prelude[2]: Comma[527,528] value=","
    prelude[3]: Whitespace[528,529] value="\n"
    prelude[4]: Ident[529,534] value="input"
    prelude[5]: Colon[534,535] value=":"
    prelude[6]: Colon[535,536] value=":"
    prelude[7]: Ident[536,545] value="-ms-track"
    prelude[8]: Whitespace[545,546] value=" "
    declarations: Declaration[549,561] name="color" name[549,554] value[556,561]
      value: Ident[556,561] value="green"
  rules[6]: QualifiedRule[687,740] block[723,740]
    prelude[0]: Delim[687,688] value="."
    prelude[1]: Ident[688,697] value="forgiving"
    prelude[2]: Colon[697,698] value=":"
    prelude[3]: Function[698,722] name="is" name[698,700]
      value[0]: Delim[701,702] value="."
      value[1]: Ident[702,703] value="b"
      value[2]: Comma[703,704] value=","
      value[3]: Whitespace[704,705] value=" "
      value[4]: Ident[705,710] value="input"
      value[5]: Colon[710,711] value=":"
      value[6]: Colon[711,712] value=":"
      value[7]: Ident[712,721] value="-ms-clear"
    prelude[4]: Whitespace[722,723] value=" "
    declarations: Declaration[726,737] name="color" name[726,731] value[733,737]
      value: Ident[733,737] value="teal"
  rules[7]: QualifiedRule[742,766] block[749,766]
    prelude[0]: Delim[742,743] value="."
    prelude[1]: Ident[743,748] value="plain"
    prelude[2]: Whitespace[748,749] value=" "
    declarations: Declaration[752,763] name="color" name[752,757] value[759,763]
      value: Ident[759,763] value="blue"
```

## prints {"mode":"beautify"}: code

```
/* Only Trident and EdgeHTML ever read these, so both rules go. */
input::-ms-expand {
  display: none;
}
input:-ms-input-placeholder {
  color: red;
}

/* Only Presto read this one. */
.opera-only :-o-prefocus {
  word-spacing: -0.43em;
}

/* A live engine in the selection reads these, so they stay. */
input::-webkit-slider-thumb {
  width: 1px;
}
input::-moz-range-thumb {
  width: 2px;
}

/* One live selector stands in this list, so the whole rule stays: taking the
   dead half out would start the live one matching. */
.kept,
input::-ms-track {
  color: green;
}

/* A forgiving list drops only the argument an engine cannot parse, so the rest
   of this selector goes on matching. */
.forgiving:is(.b, input::-ms-clear) {
  color: teal;
}

.plain {
  color: blue;
}

```

## prints {"mode":"minify"}: code

```
input::-ms-expand{display:none}input:-ms-input-placeholder{color:red}.opera-only :-o-prefocus{word-spacing:-.43em}input::-webkit-slider-thumb{width:1px}input::-moz-range-thumb{width:2px}.kept,input::-ms-track{color:green}.forgiving:is(.b,input::-ms-clear){color:teal}.plain{color:blue}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120","firefox 120","safari 17.0"]}}: code

```
input::-webkit-slider-thumb{width:1px}input::-moz-range-thumb{width:2px}.kept,input::-ms-track{color:green}.forgiving:is(.b,input::-ms-clear){color:teal}.plain{color:blue}
```

## prints {"mode":"copy"}: code

```
/* Only Trident and EdgeHTML ever read these, so both rules go. */
input::-ms-expand {
	display: none;
}
input:-ms-input-placeholder {
	color: red;
}

/* Only Presto read this one. */
.opera-only :-o-prefocus {
	word-spacing: -0.43em;
}

/* A live engine in the selection reads these, so they stay. */
input::-webkit-slider-thumb {
	width: 1px;
}
input::-moz-range-thumb {
	width: 2px;
}

/* One live selector stands in this list, so the whole rule stays: taking the
   dead half out would start the live one matching. */
.kept,
input::-ms-track {
	color: green;
}

/* A forgiving list drops only the argument an engine cannot parse, so the rest
   of this selector goes on matching. */
.forgiving:is(.b, input::-ms-clear) {
	color: teal;
}

.plain {
	color: blue;
}

```
