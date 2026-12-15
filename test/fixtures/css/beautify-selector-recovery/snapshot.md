## tokenizes: tokens

```
ident[0,5] left-square-bracket[5,6] ident[6,10] delim[10,11] string[11,18|12,17] whitespace[18,19] ident[19,20] right-square-bracket[20,21] comma[21,22] whitespace[22,23] ident[23,28] left-square-bracket[28,29] ident[29,33] delim[33,34] string[34,41|35,40] whitespace[41,42] ident[42,43] right-square-bracket[43,44] whitespace[44,45] left-curly-bracket[45,46] right-curly-bracket[46,47] whitespace[47,48] left-square-bracket[48,49] ident[49,53] delim[53,54] ident[54,55] whitespace[55,56] ident[56,57] right-square-bracket[57,58] whitespace[58,59] left-curly-bracket[59,60] right-curly-bracket[60,61] whitespace[61,62] left-square-bracket[62,63] ident[63,66] whitespace[66,67] delim[67,68] whitespace[68,69] ident[69,72] whitespace[72,73] delim[73,74] whitespace[74,75] ident[75,78] right-square-bracket[78,79] comma[79,80] whitespace[80,81] left-square-bracket[81,82] delim[82,83] whitespace[83,84] delim[84,85] whitespace[85,86] ident[86,89] right-square-bracket[89,90] comma[90,91] whitespace[91,92] left-square-bracket[92,93] delim[93,94] whitespace[94,95] ident[95,98] right-square-bracket[98,99] whitespace[99,100] left-curly-bracket[100,101] right-curly-bracket[101,102] whitespace[102,103] left-square-bracket[103,104] ident[104,107] delim[107,108] ident[108,111] delim[111,112] string[112,119|113,118] right-square-bracket[119,120] whitespace[120,121] left-curly-bracket[121,122] right-curly-bracket[122,123] whitespace[123,124] left-square-bracket[124,125] ident[125,132] delim[132,133] ident[133,136] delim[136,137] ident[137,138] whitespace[138,139] ident[139,140] right-square-bracket[140,141] whitespace[141,142] left-curly-bracket[142,143] right-curly-bracket[143,144] whitespace[144,145] left-square-bracket[145,146] ident[146,149] comment[149,159|151,157|149,151]/* delim[159,160] ident[160,163] delim[163,164] ident[164,165] whitespace[165,166] ident[166,167] right-square-bracket[167,168] whitespace[168,169] left-curly-bracket[169,170] right-curly-bracket[170,171] whitespace[171,172] delim[172,173] ident[173,180] whitespace[180,181] comment[181,193|183,191|181,183]/* whitespace[193,194] delim[194,195] delim[195,196] delim[196,197] whitespace[197,198] comment[198,209|200,207|198,200]/* whitespace[209,210] delim[210,211] ident[211,218] whitespace[218,219] left-curly-bracket[219,220] right-curly-bracket[220,221] whitespace[221,222] delim[222,223] ident[223,230] whitespace[230,231] comment[231,243|233,241|231,233]/* whitespace[243,244] delim[244,245] delim[245,246] delim[246,247] whitespace[247,248] comment[248,259|250,257|248,250]/* whitespace[259,260] delim[260,261] ident[261,268] whitespace[268,269] left-curly-bracket[269,270] right-curly-bracket[270,271] whitespace[271,272] colon[272,273] function[273,280|273,279] comment[280,292|282,290|280,282]/* delim[292,293] ident[293,299] comment[299,310|301,308|299,301]/* right-parenthesis[310,311] whitespace[311,312] delim[312,313] ident[313,317] whitespace[317,318] left-curly-bracket[318,319] right-curly-bracket[319,320] whitespace[320,321] end=321
```

## parses: tree

```
Stylesheet[0,321]
  rules[0]: QualifiedRule[0,47] block[45,47]
    prelude[0]: Ident[0,5] value="input"
    prelude[1]: SimpleBlock[5,21] value="["
      value[0]: Ident[6,10] value="type"
      value[1]: Delim[10,11] value="="
      value[2]: String[11,18] value="radio" value[12,17]
      value[3]: Whitespace[18,19] value=" "
      value[4]: Ident[19,20] value="I"
    prelude[2]: Comma[21,22] value=","
    prelude[3]: Whitespace[22,23] value=" "
    prelude[4]: Ident[23,28] value="input"
    prelude[5]: SimpleBlock[28,44] value="["
      value[0]: Ident[29,33] value="type"
      value[1]: Delim[33,34] value="="
      value[2]: String[34,41] value="radio" value[35,40]
      value[3]: Whitespace[41,42] value=" "
      value[4]: Ident[42,43] value="S"
    prelude[6]: Whitespace[44,45] value=" "
  rules[1]: QualifiedRule[48,61] block[59,61]
    prelude[0]: SimpleBlock[48,58] value="["
      value[0]: Ident[49,53] value="type"
      value[1]: Delim[53,54] value="="
      value[2]: Ident[54,55] value="a"
      value[3]: Whitespace[55,56] value=" "
      value[4]: Ident[56,57] value="x"
    prelude[1]: Whitespace[58,59] value=" "
  rules[2]: QualifiedRule[62,102] block[100,102]
    prelude[0]: SimpleBlock[62,79] value="["
      value[0]: Ident[63,66] value="foo"
      value[1]: Whitespace[66,67] value=" "
      value[2]: Delim[67,68] value="|"
      value[3]: Whitespace[68,69] value=" "
      value[4]: Ident[69,72] value="att"
      value[5]: Whitespace[72,73] value=" "
      value[6]: Delim[73,74] value="="
      value[7]: Whitespace[74,75] value=" "
      value[8]: Ident[75,78] value="val"
    prelude[1]: Comma[79,80] value=","
    prelude[2]: Whitespace[80,81] value=" "
    prelude[3]: SimpleBlock[81,90] value="["
      value[0]: Delim[82,83] value="*"
      value[1]: Whitespace[83,84] value=" "
      value[2]: Delim[84,85] value="|"
      value[3]: Whitespace[85,86] value=" "
      value[4]: Ident[86,89] value="att"
    prelude[4]: Comma[90,91] value=","
    prelude[5]: Whitespace[91,92] value=" "
    prelude[6]: SimpleBlock[92,99] value="["
      value[0]: Delim[93,94] value="|"
      value[1]: Whitespace[94,95] value=" "
      value[2]: Ident[95,98] value="att"
    prelude[7]: Whitespace[99,100] value=" "
  rules[3]: QualifiedRule[103,123] block[121,123]
    prelude[0]: SimpleBlock[103,120] value="["
      value[0]: Ident[104,107] value="foo"
      value[1]: Delim[107,108] value="|"
      value[2]: Ident[108,111] value="att"
      value[3]: Delim[111,112] value="="
      value[4]: String[112,119] value="a:b,c" value[113,118]
    prelude[1]: Whitespace[120,121] value=" "
  rules[4]: QualifiedRule[124,144] block[142,144]
    prelude[0]: SimpleBlock[124,141] value="["
      value[0]: Ident[125,132] value="foo "
      value[1]: Delim[132,133] value="|"
      value[2]: Ident[133,136] value="att"
      value[3]: Delim[136,137] value="="
      value[4]: Ident[137,138] value="a"
      value[5]: Whitespace[138,139] value=" "
      value[6]: Ident[139,140] value="I"
    prelude[1]: Whitespace[141,142] value=" "
  rules[5]: QualifiedRule[145,171] block[169,171]
    prelude[0]: SimpleBlock[145,168] value="["
      value[0]: Ident[146,149] value="foo"
      value[1]: Delim[159,160] value="|"
      value[2]: Ident[160,163] value="att"
      value[3]: Delim[163,164] value="="
      value[4]: Ident[164,165] value="a"
      value[5]: Whitespace[165,166] value=" "
      value[6]: Ident[166,167] value="I"
    prelude[1]: Whitespace[168,169] value=" "
  rules[6]: QualifiedRule[172,221] block[219,221]
    prelude[0]: Delim[172,173] value="."
    prelude[1]: Ident[173,180] value="element"
    prelude[2]: Whitespace[180,181] value=" "
    prelude[3]: Whitespace[193,194] value=" "
    prelude[4]: Delim[194,195] value=">"
    prelude[5]: Delim[195,196] value=">"
    prelude[6]: Delim[196,197] value=">"
    prelude[7]: Whitespace[197,198] value=" "
    prelude[8]: Whitespace[209,210] value=" "
    prelude[9]: Delim[210,211] value="."
    prelude[10]: Ident[211,218] value="element"
    prelude[11]: Whitespace[218,219] value=" "
  rules[7]: QualifiedRule[222,271] block[269,271]
    prelude[0]: Delim[222,223] value="."
    prelude[1]: Ident[223,230] value="element"
    prelude[2]: Whitespace[230,231] value="\n"
    prelude[3]: Whitespace[243,244] value="\n"
    prelude[4]: Delim[244,245] value=">"
    prelude[5]: Delim[245,246] value=">"
    prelude[6]: Delim[246,247] value=">"
    prelude[7]: Whitespace[247,248] value="\n"
    prelude[8]: Whitespace[259,260] value="\n"
    prelude[9]: Delim[260,261] value="."
    prelude[10]: Ident[261,268] value="element"
    prelude[11]: Whitespace[268,269] value=" "
  rules[8]: QualifiedRule[272,320] block[318,320]
    prelude[0]: Colon[272,273] value=":"
    prelude[1]: Function[273,311] name="global" name[273,279]
      value[0]: Delim[292,293] value="."
      value[1]: Ident[293,299] value="button"
    prelude[2]: Whitespace[311,312] value=" "
    prelude[3]: Delim[312,313] value="."
    prelude[4]: Ident[313,317] value="icon"
    prelude[5]: Whitespace[317,318] value=" "
```

## prints {"mode":"beautify"}: code

```
input[type="radio" I],
input[type="radio" S] {
}
[type="a" x] {
}
[foo|att="val"],
[*|att],
[|att] {
}
[foo|att="a:b,c"] {
}
[foo\20 |att="a" I] {
}
[foo/* keep */|att=a I] {
}
.element /* before */ >>> /* after */ .element {
}
.element
/* before */
>>>
/* after */
.element {
}
:global(/* before */.button/* after */) .icon {
}

```

## prints {"mode":"beautify","transforms":{"comments":false},"source":"input.css"}: code

```
input[type="radio" I],
input[type="radio" S] {
}
[type="a" x] {
}
[foo|att="val"],
[*|att],
[|att] {
}
[foo|att="a:b,c"] {
}
[foo\20 |att="a" I] {
}
[foo|att="a" I] {
}
.element >>> .element {
}
.element >>> .element {
}
:global(.button) .icon {
}

```

## prints {"mode":"copy"}: code

```
input[type="radio" I], input[type="radio" S] {}
[type=a x] {}
[foo | att = val], [* | att], [| att] {}
[foo|att="a:b,c"] {}
[foo\20 |att=a I] {}
[foo/* keep */|att=a I] {}
.element /* before */ >>> /* after */ .element {}
.element
/* before */
>>>
/* after */
.element {}
:global(/* before */.button/* after */) .icon {}

```
