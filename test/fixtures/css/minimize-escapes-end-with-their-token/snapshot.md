## tokenizes: tokens

```
comment[0,72|2,70|0,2]/* whitespace[72,73] delim[73,74] ident[74,99] whitespace[99,100] left-curly-bracket[100,101] whitespace[101,102] ident[102,103] colon[103,104] whitespace[104,105] ident[105,111] whitespace[111,112] left-parenthesis[112,113] ident[113,116] right-parenthesis[116,117] whitespace[117,118] right-curly-bracket[118,119] whitespace[119,120] delim[120,121] ident[121,141] whitespace[141,142] left-curly-bracket[142,143] whitespace[143,144] ident[144,148] colon[148,149] whitespace[149,150] number[150,151]integer whitespace[151,152] number[152,153]integer whitespace[153,154] ident[154,159] delim[159,160] whitespace[160,161] right-curly-bracket[161,162] whitespace[162,163] delim[163,164] ident[164,168] whitespace[168,169] left-curly-bracket[169,170] whitespace[170,171] ident[171,176] colon[176,177] whitespace[177,178] dimension[178,184|178,179|179,184]integer whitespace[184,185] dimension[185,188|185,186|186,188]integer whitespace[188,189] right-curly-bracket[189,190] whitespace[190,191] delim[191,192] ident[192,208] whitespace[208,209] left-curly-bracket[209,210] whitespace[210,211] ident[211,233] colon[233,234] whitespace[234,235] ident[235,240] semicolon[240,241] whitespace[241,242] ident[242,266] colon[266,267] whitespace[267,268] function[268,281|268,280] ident[281,285] right-parenthesis[285,286] whitespace[286,287] right-curly-bracket[287,288] whitespace[288,289] delim[289,290] ident[290,296] whitespace[296,297] left-curly-bracket[297,298] whitespace[298,299] ident[299,308] colon[308,309] whitespace[309,310] function[310,316|310,315] dimension[316,319|316,317|317,319]integer whitespace[319,320] ident[320,325] whitespace[325,326] dimension[326,329|326,327|327,329]integer whitespace[329,330] ident[330,334] delim[334,335] whitespace[335,336] delim[336,337] whitespace[337,338] dimension[338,341|338,339|339,341]integer right-parenthesis[341,342] whitespace[342,343] right-curly-bracket[343,344] whitespace[344,345] delim[345,346] ident[346,349] whitespace[349,350] left-curly-bracket[350,351] whitespace[351,352] ident[352,361] colon[361,362] whitespace[362,363] function[363,369|363,368] dimension[369,372|369,370|370,372]integer whitespace[372,373] dimension[373,376|373,374|374,376]integer whitespace[376,377] dimension[377,380|377,378|378,380]integer whitespace[380,381] dimension[381,390|381,382|382,390]integer right-parenthesis[390,391] delim[391,392] ident[392,401] whitespace[401,402] right-curly-bracket[402,403] whitespace[403,404] end=404
```

## parses: tree

```
Stylesheet[72,404]
  rules[0]: QualifiedRule[73,119] block[100,119]
    prelude[0]: Delim[73,74] value="."
    prelude[1]: Ident[74,99] value="name-before-a-parenthesis"
    prelude[2]: Whitespace[99,100] value=" "
    declarations: Declaration[102,118] name="x" name[102,103] value[105,117]
      value[0]: Ident[105,111] value="var"
      value[1]: Whitespace[111,112] value=" "
      value[2]: SimpleBlock[112,117] value="("
        value: Ident[113,116] value="--q"
  rules[1]: QualifiedRule[120,162] block[142,162]
    prelude[0]: Delim[120,121] value="."
    prelude[1]: Ident[121,141] value="digit-past-an-escape"
    prelude[2]: Whitespace[141,142] value=" "
    declarations: Declaration[144,161] name="flex" name[144,148] value[150,160]
      value[0]: Number[150,151] value=2 integer value[150,151]
      value[1]: Whitespace[151,152] value=" "
      value[2]: Number[152,153] value=1 integer value[152,153]
      value[3]: Whitespace[153,154] value=" "
      value[4]: Ident[154,159] value="50"
      value[5]: Delim[159,160] value="%"
  rules[2]: QualifiedRule[163,190] block[169,190]
    prelude[0]: Delim[163,164] value="."
    prelude[1]: Ident[164,168] value="unit"
    prelude[2]: Whitespace[168,169] value=" "
    declarations: Declaration[171,189] name="inset" name[171,176] value[178,188]
      value[0]: Dimension[178,184] name="px" value=1 integer name[179,184] value[178,179]
      value[1]: Whitespace[184,185] value=" "
      value[2]: Dimension[185,188] name="px" value=2 integer name[186,188] value[185,186]
  rules[3]: QualifiedRule[191,288] block[209,288]
    prelude[0]: Delim[191,192] value="."
    prelude[1]: Ident[192,208] value="escaped-argument"
    prelude[2]: Whitespace[208,209] value=" "
    declarations[0]: Declaration[211,240] name="corner-end-start-shape" name[211,233] value[235,240]
      value: Ident[235,240] value="scoop"
    declarations[1]: Declaration[242,287] name="corner-start-start-shape" name[242,266] value[268,286]
      value: Function[268,286] name="superellipse" name[268,280]
        value: Ident[281,285] value="3"
  rules[4]: QualifiedRule[289,344] block[297,344]
    prelude[0]: Delim[289,290] value="."
    prelude[1]: Ident[290,296] value="radius"
    prelude[2]: Whitespace[296,297] value=" "
    declarations: Declaration[299,343] name="grid-area" name[299,308] value[310,342]
      value: Function[310,342] name="inset" name[310,315]
        value[0]: Dimension[316,319] name="px" value=1 integer name[317,319] value[316,317]
        value[1]: Whitespace[319,320] value=" "
        value[2]: Ident[320,325] value="round"
        value[3]: Whitespace[325,326] value=" "
        value[4]: Dimension[326,329] name="px" value=0 integer name[327,329] value[326,327]
        value[5]: Whitespace[329,330] value=" "
        value[6]: Ident[330,334] value="0"
        value[7]: Delim[334,335] value="%"
        value[8]: Whitespace[335,336] value=" "
        value[9]: Delim[336,337] value="/"
        value[10]: Whitespace[337,338] value=" "
        value[11]: Dimension[338,341] name="em" value=0 integer name[339,341] value[338,339]
  rules[5]: QualifiedRule[345,403] block[350,403]
    prelude[0]: Delim[345,346] value="."
    prelude[1]: Ident[346,349] value="end"
    prelude[2]: Whitespace[349,350] value=" "
    declarations: Declaration[352,402] name="container" important name[352,361] value[363,391]
      value: Function[363,391] name="inset" name[363,368]
        value[0]: Dimension[369,372] name="px" value=1 integer name[370,372] value[369,370]
        value[1]: Whitespace[372,373] value=" "
        value[2]: Dimension[373,376] name="px" value=2 integer name[374,376] value[373,374]
        value[3]: Whitespace[376,377] value=" "
        value[4]: Dimension[377,380] name="px" value=1 integer name[378,380] value[377,378]
        value[5]: Whitespace[380,381] value=" "
        value[6]: Dimension[381,390] name="px" value=2 integer name[382,390] value[381,382]
```

## prints {"mode":"beautify"}: code

```
/* The whitespace ending a hex escape is part of it, not a separator. */
.name-before-a-parenthesis {
  x: va\72  (--q);
}
.digit-past-an-escape {
  flex: 2 1 \35 0%;
}
.unit {
  inset: 1p\78  2px;
}
.escaped-argument {
  corner-end-start-shape: scoop;
  corner-start-start-shape: superellipse(\33 );
}
.radius {
  grid-area: inset(1px round 0px \30 % / 0em);
}
.end {
  container: inset(1px 2px 1px 2p\000078) !important;
}

```

## prints {"mode":"minify"}: code

```
.name-before-a-parenthesis{x:var (--q)}.digit-past-an-escape{flex:2 1 \35 0%}.unit{inset:1p\78  2px}.escaped-argument{corner-end-start-shape:scoop;corner-start-start-shape:superellipse(\33 )}.radius{grid-area:inset(1px round 0px \30 %/0em)}.end{container:inset(1px 2px 1px 2p\000078)!important}
```

## prints {"mode":"minify","dropOverriddenDeclarations":true}: code

```
.name-before-a-parenthesis{x:var (--q)}.digit-past-an-escape{flex:2 1 \35 0%}.unit{inset:1p\78  2px}.escaped-argument{corner-end-start-shape:scoop;corner-start-start-shape:superellipse(\33 )}.radius{grid-area:inset(1px round 0px \30 %/0em)}.end{container:inset(1px 2px 1px 2p\000078)!important}
```

## prints {"mode":"minify","transforms":{"rewriteEscapes":false}}: code

```
.name-before-a-parenthesis{x:va\72  (--q)}.digit-past-an-escape{flex:2 1 \35 0%}.unit{inset:1p\78  2px}.escaped-argument{corner-end-start-shape:scoop;corner-start-start-shape:superellipse(\33 )}.radius{grid-area:inset(1px round 0px \30 %/0em)}.end{container:inset(1px 2px 1px 2p\000078)!important}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 80"]}}: code

```
.name-before-a-parenthesis{x:var (--q)}.digit-past-an-escape{flex:2 1 \35 0%}.unit{top:1p\78;right:2px;bottom:1p\78;left:2px}.escaped-argument{corner-end-start-shape:scoop;corner-start-start-shape:superellipse(\33 )}.radius{grid-area:inset(1px round 0px \30 %/0em)}.end{container:inset(1px 2px 1px 2p\000078)!important}
```

## prints {"mode":"copy"}: code

```
/* The whitespace ending a hex escape is part of it, not a separator. */
.name-before-a-parenthesis { x: va\72  (--q) }
.digit-past-an-escape { flex: 2 1 \35 0% }
.unit { inset: 1p\78  2px }
.escaped-argument { corner-end-start-shape: scoop; corner-start-start-shape: superellipse(\33 ) }
.radius { grid-area: inset(1px round 0px \30 % / 0em) }
.end { container: inset(1px 2px 1px 2p\000078)!important }

```
