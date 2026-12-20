## tokenizes: tokens

```
whitespace[0,1] delim[1,2] ident[2,13] whitespace[13,14] comment[14,25|16,23|14,16]/* whitespace[25,26] colon[26,27] function[27,34|27,33] comment[34,46|36,44|34,36]/* delim[46,47] ident[47,53] comment[53,64|55,62|53,55]/* right-parenthesis[64,65] whitespace[65,66] comment[66,83|68,81|66,68]/* whitespace[83,84] delim[84,85] ident[85,89] whitespace[89,90] left-curly-bracket[90,91] right-curly-bracket[91,92] whitespace[92,93] delim[93,94] ident[94,105] whitespace[105,106] comment[106,117|108,115|106,108]/* whitespace[117,118] colon[118,119] function[119,125|119,124] comment[125,137|127,135|125,127]/* delim[137,138] ident[138,144] comment[144,155|146,153|144,146]/* right-parenthesis[155,156] whitespace[156,157] comment[157,174|159,172|157,159]/* whitespace[174,175] delim[175,176] ident[176,180] whitespace[180,181] left-curly-bracket[181,182] right-curly-bracket[182,183] whitespace[183,184] colon[184,185] function[185,192|185,191] comment[192,204|194,202|192,194]/* delim[204,205] ident[205,211] left-square-bracket[211,212] ident[212,218] delim[218,219] string[219,226|220,225] right-square-bracket[226,227] comment[227,238|229,236|227,229]/* right-parenthesis[238,239] whitespace[239,240] left-curly-bracket[240,241] right-curly-bracket[241,242] whitespace[242,243] colon[243,244] function[244,250|244,249] comment[250,262|252,260|250,252]/* delim[262,263] ident[263,269] whitespace[269,270] delim[270,271] ident[271,275] comment[275,286|277,284|275,277]/* right-parenthesis[286,287] whitespace[287,288] left-curly-bracket[288,289] right-curly-bracket[289,290] whitespace[290,291] colon[291,292] function[292,299|292,298] comment[299,311|301,309|299,301]/* delim[311,312] ident[312,318] comma[318,319] whitespace[319,320] delim[320,321] ident[321,325] comment[325,336|327,334|325,327]/* right-parenthesis[336,337] whitespace[337,338] left-curly-bracket[338,339] right-curly-bracket[339,340] whitespace[340,341] colon[341,342] function[342,349|342,348] comment[349,367|351,365|349,351]/* delim[367,368] ident[368,374] right-parenthesis[374,375] whitespace[375,376] left-curly-bracket[376,377] right-curly-bracket[377,378] whitespace[378,379] ident[379,380] whitespace[380,381] comment[381,390|383,388|381,383]/* whitespace[390,391] comment[391,400|393,398|391,393]/* whitespace[400,401] ident[401,402] whitespace[402,403] left-curly-bracket[403,404] right-curly-bracket[404,405] whitespace[405,406] ident[406,407] comment[407,414|409,412|407,409]/* delim[414,415] delim[415,416] delim[416,417] ident[417,418] whitespace[418,419] left-curly-bracket[419,420] right-curly-bracket[420,421] whitespace[421,422] end=422
```

## parses: tree

```
Stylesheet[0,422]
  rules[0]: QualifiedRule[1,92] block[90,92]
    prelude[0]: Delim[1,2] value="."
    prelude[1]: Ident[2,13] value="application"
    prelude[2]: Whitespace[13,14] value=" "
    prelude[3]: Whitespace[25,26] value=" "
    prelude[4]: Colon[26,27] value=":"
    prelude[5]: Function[27,65] name="global" name[27,33]
      value[0]: Delim[46,47] value="."
      value[1]: Ident[47,53] value="button"
    prelude[6]: Whitespace[65,66] value=" "
    prelude[7]: Whitespace[83,84] value=" "
    prelude[8]: Delim[84,85] value="."
    prelude[9]: Ident[85,89] value="icon"
    prelude[10]: Whitespace[89,90] value=" "
  rules[1]: QualifiedRule[93,183] block[181,183]
    prelude[0]: Delim[93,94] value="."
    prelude[1]: Ident[94,105] value="application"
    prelude[2]: Whitespace[105,106] value=" "
    prelude[3]: Whitespace[117,118] value=" "
    prelude[4]: Colon[118,119] value=":"
    prelude[5]: Function[119,156] name="local" name[119,124]
      value[0]: Delim[137,138] value="."
      value[1]: Ident[138,144] value="button"
    prelude[6]: Whitespace[156,157] value=" "
    prelude[7]: Whitespace[174,175] value=" "
    prelude[8]: Delim[175,176] value="."
    prelude[9]: Ident[176,180] value="icon"
    prelude[10]: Whitespace[180,181] value=" "
  rules[2]: QualifiedRule[184,242] block[240,242]
    prelude[0]: Colon[184,185] value=":"
    prelude[1]: Function[185,239] name="global" name[185,191]
      value[0]: Delim[204,205] value="."
      value[1]: Ident[205,211] value="button"
      value[2]: SimpleBlock[211,227] value="["
        value[0]: Ident[212,218] value="data-x"
        value[1]: Delim[218,219] value="="
        value[2]: String[219,226] value="a,b:c" value[220,225]
    prelude[2]: Whitespace[239,240] value=" "
  rules[3]: QualifiedRule[243,290] block[288,290]
    prelude[0]: Colon[243,244] value=":"
    prelude[1]: Function[244,287] name="local" name[244,249]
      value[0]: Delim[262,263] value="."
      value[1]: Ident[263,269] value="button"
      value[2]: Whitespace[269,270] value=" "
      value[3]: Delim[270,271] value="."
      value[4]: Ident[271,275] value="icon"
    prelude[2]: Whitespace[287,288] value=" "
  rules[4]: QualifiedRule[291,340] block[338,340]
    prelude[0]: Colon[291,292] value=":"
    prelude[1]: Function[292,337] name="global" name[292,298]
      value[0]: Delim[311,312] value="."
      value[1]: Ident[312,318] value="button"
      value[2]: Comma[318,319] value=","
      value[3]: Whitespace[319,320] value=" "
      value[4]: Delim[320,321] value="."
      value[5]: Ident[321,325] value="icon"
    prelude[2]: Whitespace[337,338] value=" "
  rules[5]: QualifiedRule[341,378] block[376,378]
    prelude[0]: Colon[341,342] value=":"
    prelude[1]: Function[342,375] name="global" name[342,348]
      value[0]: Delim[367,368] value="."
      value[1]: Ident[368,374] value="button"
    prelude[2]: Whitespace[375,376] value=" "
  rules[6]: QualifiedRule[379,405] block[403,405]
    prelude[0]: Ident[379,380] value="a"
    prelude[1]: Whitespace[380,381] value=" "
    prelude[2]: Whitespace[390,391] value="\n"
    prelude[3]: Whitespace[400,401] value=" "
    prelude[4]: Ident[401,402] value="b"
    prelude[5]: Whitespace[402,403] value=" "
  rules[7]: QualifiedRule[406,421] block[419,421]
    prelude[0]: Ident[406,407] value="a"
    prelude[1]: Delim[414,415] value=">"
    prelude[2]: Delim[415,416] value=">"
    prelude[3]: Delim[416,417] value=">"
    prelude[4]: Ident[417,418] value="b"
    prelude[5]: Whitespace[418,419] value=" "
```

## prints {"mode":"beautify"}: code

```
.application /* scope */ :global(/* before */.button/* after */) /* after scope */ .icon {
}
.application /* scope */ :local(/* before */.button/* after */) /* after scope */ .icon {
}
:global(/* before */.button[data-x="a,b:c"]/* after */) {
}
:local(/* before */.button .icon/* after */) {
}
:global(/* before */.button, .icon/* after */) {
}
:global(/* first
second */.button) {
}
a /* one */
/* two */ b {
}
a/* c */>>> b {
}

```

## prints {"mode":"beautify","transforms":{"comments":false},"source":"input.css"}: code

```
.application :global(.button) .icon {
}
.application :local(.button) .icon {
}
:global(.button[data-x="a,b:c"]) {
}
:local(.button .icon) {
}
:global(.button, .icon) {
}
:global(.button) {
}
a b {
}
a >>> b {
}

```

## prints {"mode":"copy"}: code

```
 .application /* scope */ :global(/* before */.button/* after */) /* after scope */ .icon {}
.application /* scope */ :local(/* before */.button/* after */) /* after scope */ .icon {}
:global(/* before */.button[data-x="a,b:c"]/* after */) {}
:local(/* before */.button .icon/* after */) {}
:global(/* before */.button, .icon/* after */) {}
:global(/* first
second */.button) {}
a /* one */
/* two */ b {}
a/* c */>>>b {}

```
