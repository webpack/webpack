## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,14] ident[14,23] colon[23,24] whitespace[24,25] dimension[25,30|25,28|28,30]integer semicolon[30,31] whitespace[31,34] ident[34,43] colon[43,44] whitespace[44,45] dimension[45,50|45,48|48,50]integer semicolon[50,51] whitespace[51,52] right-curly-bracket[52,53] whitespace[53,55] at-keyword[55,64|56,64] whitespace[64,65] left-curly-bracket[65,66] whitespace[66,67] ident[67,76] colon[76,77] whitespace[77,78] dimension[78,83|78,81|81,83]integer semicolon[83,84] whitespace[84,85] ident[85,94] colon[94,95] whitespace[95,96] dimension[96,101|96,99|99,101]integer semicolon[101,102] whitespace[102,103] right-curly-bracket[103,104] whitespace[104,106] at-keyword[106,115|107,115] left-curly-bracket[115,116] whitespace[116,119] ident[119,128] colon[128,129] whitespace[129,130] dimension[130,135|130,133|133,135]integer semicolon[135,136] whitespace[136,139] ident[139,148] colon[148,149] whitespace[149,150] dimension[150,155|150,153|153,155]integer semicolon[155,156] whitespace[156,157] right-curly-bracket[157,158] whitespace[158,160] at-keyword[160,169|161,169] whitespace[169,171] left-curly-bracket[171,172] whitespace[172,175] ident[175,184] colon[184,185] whitespace[185,186] dimension[186,191|186,189|189,191]integer semicolon[191,192] whitespace[192,195] ident[195,204] colon[204,205] whitespace[205,206] dimension[206,211|206,209|209,211]integer semicolon[211,212] whitespace[212,213] right-curly-bracket[213,214] whitespace[214,216] at-keyword[216,225|217,225] whitespace[225,226] left-curly-bracket[226,227] whitespace[227,228] ident[228,237] whitespace[237,238] colon[238,239] whitespace[239,240] dimension[240,245|240,243|243,245]integer whitespace[245,246] semicolon[246,247] whitespace[247,248] ident[248,257] whitespace[257,258] colon[258,259] whitespace[259,260] dimension[260,265|260,263|263,265]integer whitespace[265,266] semicolon[266,267] whitespace[267,268] right-curly-bracket[268,269] whitespace[269,271] at-keyword[271,280|272,280] whitespace[280,282] left-curly-bracket[282,283] whitespace[283,285] ident[285,294] whitespace[294,296] colon[296,297] whitespace[297,299] dimension[299,304|299,302|302,304]integer whitespace[304,306] semicolon[306,307] whitespace[307,309] ident[309,318] whitespace[318,320] colon[320,321] whitespace[321,323] dimension[323,328|323,326|326,328]integer whitespace[328,330] semicolon[330,331] whitespace[331,333] right-curly-bracket[333,334] whitespace[334,335] end=335
```

## parses: tree

```
Stylesheet[0,335]
  rules[0]: AtRule[0,53] name="viewport" name[1,9] block[10,53]
    prelude: Whitespace[9,10] value=" "
    declarations[0]: Declaration[14,30] name="min-width" name[14,23] value[25,30]
      value: Dimension[25,30] name="px" value=640 integer name[28,30] value[25,28]
    declarations[1]: Declaration[34,50] name="max-width" name[34,43] value[45,50]
      value: Dimension[45,50] name="px" value=800 integer name[48,50] value[45,48]
  rules[1]: AtRule[55,104] name="viewport" name[56,64] block[65,104]
    prelude: Whitespace[64,65] value=" "
    declarations[0]: Declaration[67,83] name="min-width" name[67,76] value[78,83]
      value: Dimension[78,83] name="px" value=640 integer name[81,83] value[78,81]
    declarations[1]: Declaration[85,101] name="max-width" name[85,94] value[96,101]
      value: Dimension[96,101] name="px" value=800 integer name[99,101] value[96,99]
  rules[2]: AtRule[106,158] name="viewport" name[107,115] block[115,158]
    declarations[0]: Declaration[119,135] name="min-width" name[119,128] value[130,135]
      value: Dimension[130,135] name="px" value=640 integer name[133,135] value[130,133]
    declarations[1]: Declaration[139,155] name="max-width" name[139,148] value[150,155]
      value: Dimension[150,155] name="px" value=800 integer name[153,155] value[150,153]
  rules[3]: AtRule[160,214] name="viewport" name[161,169] block[171,214]
    prelude: Whitespace[169,171] value="  "
    declarations[0]: Declaration[175,191] name="min-width" name[175,184] value[186,191]
      value: Dimension[186,191] name="px" value=640 integer name[189,191] value[186,189]
    declarations[1]: Declaration[195,211] name="max-width" name[195,204] value[206,211]
      value: Dimension[206,211] name="px" value=800 integer name[209,211] value[206,209]
  rules[4]: AtRule[216,269] name="viewport" name[217,225] block[226,269]
    prelude: Whitespace[225,226] value="\n"
    declarations[0]: Declaration[228,246] name="min-width" name[228,237] value[240,245]
      value: Dimension[240,245] name="px" value=640 integer name[243,245] value[240,243]
    declarations[1]: Declaration[248,266] name="max-width" name[248,257] value[260,265]
      value: Dimension[260,265] name="px" value=800 integer name[263,265] value[260,263]
  rules[5]: AtRule[271,334] name="viewport" name[272,280] block[282,334]
    prelude: Whitespace[280,282] value="\n\n"
    declarations[0]: Declaration[285,306] name="min-width" name[285,294] value[299,304]
      value: Dimension[299,304] name="px" value=640 integer name[302,304] value[299,302]
    declarations[1]: Declaration[309,330] name="max-width" name[309,318] value[323,328]
      value: Dimension[323,328] name="px" value=800 integer name[326,328] value[323,326]
```

## prints {"mode":"beautify"}: code

```
@viewport {
  min-width: 640px;
  max-width: 800px;
}

@viewport {
  min-width: 640px;
  max-width: 800px;
}

@viewport {
  min-width: 640px;
  max-width: 800px;
}

@viewport {
  min-width: 640px;
  max-width: 800px;
}

@viewport {
  min-width: 640px;
  max-width: 800px;
}

@viewport {
  min-width: 640px;

  max-width: 800px;
}

```

## prints {"mode":"minify"}: code

```
@viewport{min-width:640px;max-width:800px}@viewport{min-width:640px;max-width:800px}@viewport{min-width:640px;max-width:800px}@viewport{min-width:640px;max-width:800px}@viewport{min-width:640px;max-width:800px}@viewport{min-width:640px;max-width:800px}
```

## prints {"mode":"copy"}: code

```
@viewport {
  min-width: 640px;
  max-width: 800px;
}

@viewport {
min-width: 640px;
max-width: 800px;
}

@viewport{
  min-width: 640px;
  max-width: 800px;
}

@viewport  {
  min-width: 640px;
  max-width: 800px;
}

@viewport
{
min-width
:
640px
;
max-width
:
800px
;
}

@viewport

{

min-width

:

640px

;

max-width

:

800px

;

}

```
