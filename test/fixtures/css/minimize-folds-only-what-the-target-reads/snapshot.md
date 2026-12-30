## tokenizes: tokens

```
comment[0,73|2,71|0,2]/* whitespace[73,74] delim[74,75] ident[75,84] whitespace[84,85] left-curly-bracket[85,86] whitespace[86,87] ident[87,91] colon[91,92] whitespace[92,93] ident[93,97] whitespace[97,98] number[98,99]integer semicolon[99,100] whitespace[100,101] ident[101,111] colon[111,112] whitespace[112,113] dimension[113,116|113,114|114,116]integer whitespace[116,117] right-curly-bracket[117,118] whitespace[118,119] delim[119,120] ident[120,137] whitespace[137,138] left-curly-bracket[138,139] whitespace[139,140] ident[140,162] colon[162,163] whitespace[163,164] dimension[164,167|164,165|165,167]integer semicolon[167,168] whitespace[168,169] ident[169,191] colon[191,192] whitespace[192,193] ident[193,198] semicolon[198,199] whitespace[199,200] ident[200,222] colon[222,223] whitespace[223,224] function[224,230|224,229] ident[230,234] whitespace[234,235] number[235,236]integer whitespace[236,237] number[237,238]integer whitespace[238,239] number[239,240]integer right-parenthesis[240,241] whitespace[241,242] right-curly-bracket[242,243] whitespace[243,244] delim[244,245] ident[245,264] whitespace[264,265] left-curly-bracket[265,266] whitespace[266,267] ident[267,283] colon[283,284] whitespace[284,285] dimension[285,288|285,286|286,288]integer semicolon[288,289] whitespace[289,290] ident[290,306] colon[306,307] whitespace[307,308] ident[308,313] semicolon[313,314] whitespace[314,315] ident[315,331] colon[331,332] whitespace[332,333] function[333,337|333,336] number[337,338]integer whitespace[338,339] number[339,340]integer right-parenthesis[340,341] whitespace[341,342] right-curly-bracket[342,343] whitespace[343,344] delim[344,345] ident[345,371] whitespace[371,372] left-curly-bracket[372,373] whitespace[373,374] ident[374,393] colon[393,394] whitespace[394,395] dimension[395,398|395,396|396,398]integer semicolon[398,399] whitespace[399,400] ident[400,419] colon[419,420] whitespace[420,421] function[421,425|421,424] ident[425,431] comma[431,432] whitespace[432,433] left-parenthesis[433,434] right-parenthesis[434,435] right-square-bracket[435,436] right-parenthesis[436,437] whitespace[437,438] right-curly-bracket[438,439] whitespace[439,440] delim[440,441] ident[441,453] whitespace[453,454] left-curly-bracket[454,455] whitespace[455,456] ident[456,462] colon[462,463] whitespace[463,464] dimension[464,467|464,465|465,467]integer semicolon[467,468] whitespace[468,469] ident[469,479] colon[479,480] whitespace[480,481] dimension[481,484|481,482|482,484]integer semicolon[484,485] whitespace[485,486] ident[486,496] colon[496,497] whitespace[497,498] function[498,502|498,501] number[502,503]integer right-parenthesis[503,504] whitespace[504,505] right-curly-bracket[505,506] whitespace[506,507] delim[507,508] ident[508,520] whitespace[520,521] left-curly-bracket[521,522] whitespace[522,523] ident[523,530] colon[530,531] whitespace[531,532] number[532,533]integer semicolon[533,534] whitespace[534,535] ident[535,542] colon[542,543] whitespace[543,544] number[544,545]integer delim[545,546] whitespace[546,547] right-curly-bracket[547,548] whitespace[548,549] delim[549,550] ident[550,565] whitespace[565,566] left-curly-bracket[566,567] whitespace[567,568] ident[568,583] colon[583,584] whitespace[584,585] ident[585,596] whitespace[596,597] ident[597,601] whitespace[601,602] right-curly-bracket[602,603] whitespace[603,604] delim[604,605] ident[605,622] whitespace[622,623] left-curly-bracket[623,624] whitespace[624,625] ident[625,647] colon[647,648] whitespace[648,649] ident[649,653] right-parenthesis[653,654] whitespace[654,655] number[655,656]integer semicolon[656,657] whitespace[657,658] ident[658,663] colon[663,664] whitespace[664,665] ident[665,668] semicolon[668,669] whitespace[669,670] ident[670,673] colon[673,674] whitespace[674,675] dimension[675,678|675,676|676,678]integer whitespace[678,679] right-curly-bracket[679,680] whitespace[680,681] delim[681,682] ident[682,699] whitespace[699,700] left-curly-bracket[700,701] whitespace[701,702] ident[702,706] colon[706,707] whitespace[707,708] dimension[708,711|708,709|709,711]integer whitespace[711,712] right-curly-bracket[712,713] whitespace[713,714] end=714
```

## parses: tree

```
Stylesheet[73,714]
  rules[0]: QualifiedRule[74,118] block[85,118]
    prelude[0]: Delim[74,75] value="."
    prelude[1]: Ident[75,84] value="flex-void"
    prelude[2]: Whitespace[84,85] value=" "
    declarations[0]: Declaration[87,99] name="flex" name[87,91] value[93,99]
      value[0]: Ident[93,97] value="span"
      value[1]: Whitespace[97,98] value=" "
      value[2]: Number[98,99] value=2 integer value[98,99]
    declarations[1]: Declaration[101,117] name="flex-basis" name[101,111] value[113,116]
      value: Dimension[113,116] name="px" value=3 integer name[114,116] value[113,114]
  rules[1]: QualifiedRule[119,243] block[138,243]
    prelude[0]: Delim[119,120] value="."
    prelude[1]: Ident[120,137] value="border-void-color"
    prelude[2]: Whitespace[137,138] value=" "
    declarations[0]: Declaration[140,167] name="border-block-end-width" name[140,162] value[164,167]
      value: Dimension[164,167] name="px" value=2 integer name[165,167] value[164,165]
    declarations[1]: Declaration[169,198] name="border-block-end-style" name[169,191] value[193,198]
      value: Ident[193,198] value="solid"
    declarations[2]: Declaration[200,242] name="border-block-end-color" name[200,222] value[224,241]
      value: Function[224,241] name="color" name[224,229]
        value[0]: Ident[230,234] value="--my"
        value[1]: Whitespace[234,235] value=" "
        value[2]: Number[235,236] value=1 integer value[235,236]
        value[3]: Whitespace[236,237] value=" "
        value[4]: Number[237,238] value=2 integer value[237,238]
        value[5]: Whitespace[238,239] value=" "
        value[6]: Number[239,240] value=3 integer value[239,240]
  rules[2]: QualifiedRule[244,343] block[265,343]
    prelude[0]: Delim[244,245] value="."
    prelude[1]: Ident[245,264] value="border-void-channel"
    prelude[2]: Whitespace[264,265] value=" "
    declarations[0]: Declaration[267,288] name="border-top-width" name[267,283] value[285,288]
      value: Dimension[285,288] name="px" value=1 integer name[286,288] value[285,286]
    declarations[1]: Declaration[290,313] name="border-top-style" name[290,306] value[308,313]
      value: Ident[308,313] value="solid"
    declarations[2]: Declaration[315,342] name="border-top-color" name[315,331] value[333,341]
      value: Function[333,341] name="rgb" name[333,336]
        value[0]: Number[337,338] value=1 integer value[337,338]
        value[1]: Whitespace[338,339] value=" "
        value[2]: Number[339,340] value=2 integer value[339,340]
  rules[3]: QualifiedRule[344,439] block[372,439]
    prelude[0]: Delim[344,345] value="."
    prelude[1]: Ident[345,371] value="substitution-stray-bracket"
    prelude[2]: Whitespace[371,372] value=" "
    declarations[0]: Declaration[374,398] name="border-bottom-width" name[374,393] value[395,398]
      value: Dimension[395,398] name="px" value=1 integer name[396,398] value[395,396]
    declarations[1]: Declaration[400,438] name="border-bottom-width" name[400,419] value[421,437]
      value: Function[421,437] name="var" name[421,424]
        value[0]: Ident[425,431] value="--name"
        value[1]: Comma[431,432] value=","
        value[2]: Whitespace[432,433] value=" "
        value[3]: SimpleBlock[433,435] value="("
        value[4]: RightSquareBracket[435,436] value="]"
  rules[4]: QualifiedRule[440,506] block[454,506]
    prelude[0]: Delim[440,441] value="."
    prelude[1]: Ident[441,453] value="later-unread"
    prelude[2]: Whitespace[453,454] value=" "
    declarations[0]: Declaration[456,467] name="margin" name[456,462] value[464,467]
      value: Dimension[464,467] name="px" value=1 integer name[465,467] value[464,465]
    declarations[1]: Declaration[469,484] name="margin-top" name[469,479] value[481,484]
      value: Dimension[481,484] name="px" value=2 integer name[482,484] value[481,482]
    declarations[2]: Declaration[486,505] name="margin-top" name[486,496] value[498,504]
      value: Function[498,504] name="foo" name[498,501]
        value: Number[502,503] value=1 integer value[502,503]
  rules[5]: QualifiedRule[507,548] block[521,548]
    prelude[0]: Delim[507,508] value="."
    prelude[1]: Ident[508,520] value="trailing-dot"
    prelude[2]: Whitespace[520,521] value=" "
    declarations[0]: Declaration[523,533] name="opacity" name[523,530] value[532,533]
      value: Number[532,533] value=1 integer value[532,533]
    declarations[1]: Declaration[535,547] name="opacity" name[535,542] value[544,546]
      value[0]: Number[544,545] value=1 integer value[544,545]
      value[1]: Delim[545,546] value="."
  rules[6]: QualifiedRule[549,603] block[566,603]
    prelude[0]: Delim[549,550] value="."
    prelude[1]: Ident[550,565] value="background-size"
    prelude[2]: Whitespace[565,566] value=" "
    declarations: Declaration[568,602] name="background-size" name[568,583] value[585,601]
      value[0]: Ident[585,596] value="cover"
      value[1]: Whitespace[596,597] value=" "
      value[2]: Ident[597,601] value="auto"
  rules[7]: QualifiedRule[604,680] block[623,680]
    prelude[0]: Delim[604,605] value="."
    prelude[1]: Ident[605,622] value="stray-parenthesis"
    prelude[2]: Whitespace[622,623] value=" "
    declarations[0]: Declaration[625,656] name="contain-intrinsic-size" name[625,647] value[649,656]
      value[0]: Ident[649,653] value="none"
      value[1]: RightParenthesis[653,654] value=")"
      value[2]: Whitespace[654,655] value=" "
      value[3]: Number[655,656] value=0 integer value[655,656]
    declarations[1]: Declaration[658,668] name="color" name[658,663] value[665,668]
      value: Ident[665,668] value="red"
    declarations[2]: Declaration[670,679] name="top" name[670,673] value[675,678]
      value: Dimension[675,678] name="px" value=1 integer name[676,678] value[675,676]
  rules[8]: QualifiedRule[681,713] block[700,713]
    prelude[0]: Delim[681,682] value="."
    prelude[1]: Ident[682,699] value="stray-parenthesis"
    prelude[2]: Whitespace[699,700] value=" "
    declarations: Declaration[702,712] name="left" name[702,706] value[708,711]
      value: Dimension[708,711] name="px" value=2 integer name[709,711] value[708,709]
```

## prints {"mode":"beautify"}: code

```
/* A shorthand is dropped whole where a longhand alone would go alone. */
.flex-void {
  flex: span 2;
  flex-basis: 3px;
}
.border-void-color {
  border-block-end-width: 2px;
  border-block-end-style: solid;
  border-block-end-color: color(--my 1 2 3);
}
.border-void-channel {
  border-top-width: 1px;
  border-top-style: solid;
  border-top-color: rgb(1 2);
}
.substitution-stray-bracket {
  border-bottom-width: 1px;
  border-bottom-width: var(--name, ()]);
}
.later-unread {
  margin: 1px;
  margin-top: 2px;
  margin-top: foo(1);
}
.trailing-dot {
  opacity: 1;
  opacity: 1.;
}
.background-size {
  background-size: cov\000065r auto;
}
.stray-parenthesis {
  contain-intrinsic-size: none) 0;
  color: red;
  top: 1px;
}
.stray-parenthesis {
  left: 2px;
}

```

## prints {"mode":"minify"}: code

```
.flex-void{flex:span 2;flex-basis:3px}.border-void-color{border-block-end-width:2px;border-block-end-style:solid;border-block-end-color:color(--my 1 2 3)}.border-void-channel{border-top-width:1px;border-top-style:solid;border-top-color:rgb(1 2)}.substitution-stray-bracket{border-bottom-width:1px;border-bottom-width:var(--name,()])}.later-unread{margin:2px 1px 1px;margin-top:foo(1)}.trailing-dot{opacity:1;opacity:1.}.background-size{background-size:cover auto}.stray-parenthesis{contain-intrinsic-size:none)0;color:red;top:1px;left:2px}
```

## prints {"mode":"minify","dropOverriddenDeclarations":true}: code

```
.flex-void{flex:span 2;flex-basis:3px}.border-void-color{border-block-end-width:2px;border-block-end-style:solid;border-block-end-color:color(--my 1 2 3)}.border-void-channel{border-top-width:1px;border-top-style:solid;border-top-color:rgb(1 2)}.substitution-stray-bracket{border-bottom-width:1px;border-bottom-width:var(--name,()])}.later-unread{margin:2px 1px 1px;margin-top:foo(1)}.trailing-dot{opacity:1;opacity:1.}.background-size{background-size:cover auto}.stray-parenthesis{contain-intrinsic-size:none)0;color:red;top:1px;left:2px}
```

## prints {"mode":"minify","transforms":{"rewriteEscapes":false}}: code

```
.flex-void{flex:span 2;flex-basis:3px}.border-void-color{border-block-end-width:2px;border-block-end-style:solid;border-block-end-color:color(--my 1 2 3)}.border-void-channel{border-top-width:1px;border-top-style:solid;border-top-color:rgb(1 2)}.substitution-stray-bracket{border-bottom-width:1px;border-bottom-width:var(--name,()])}.later-unread{margin:2px 1px 1px;margin-top:foo(1)}.trailing-dot{opacity:1;opacity:1.}.background-size{background-size:cov\000065r auto}.stray-parenthesis{contain-intrinsic-size:none)0;color:red;top:1px;left:2px}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 80"]}}: code

```
.flex-void{flex:span 2;flex-basis:3px}.border-void-color{border-block-end-width:2px;border-block-end-style:solid;border-block-end-color:color(--my 1 2 3)}.border-void-channel{border-top-width:1px;border-top-style:solid;border-top-color:rgb(1 2)}.substitution-stray-bracket{border-bottom-width:1px;border-bottom-width:var(--name,()])}.later-unread{margin:2px 1px 1px;margin-top:foo(1)}.trailing-dot{opacity:1;opacity:1.}.background-size{background-size:cover auto}.stray-parenthesis{contain-intrinsic-size:none)0;color:red;top:1px;left:2px}
```

## prints {"mode":"copy"}: code

```
/* A shorthand is dropped whole where a longhand alone would go alone. */
.flex-void { flex: span 2; flex-basis: 3px }
.border-void-color { border-block-end-width: 2px; border-block-end-style: solid; border-block-end-color: color(--my 1 2 3) }
.border-void-channel { border-top-width: 1px; border-top-style: solid; border-top-color: rgb(1 2) }
.substitution-stray-bracket { border-bottom-width: 1px; border-bottom-width: var(--name, ()]) }
.later-unread { margin: 1px; margin-top: 2px; margin-top: foo(1) }
.trailing-dot { opacity: 1; opacity: 1. }
.background-size { background-size: cov\000065r auto }
.stray-parenthesis { contain-intrinsic-size: none) 0; color: red; top: 1px }
.stray-parenthesis { left: 2px }

```
