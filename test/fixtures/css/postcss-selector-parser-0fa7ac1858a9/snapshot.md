## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,15] delim[15,16] delim[16,17] string[17,44|18,43] right-square-bracket[44,45] left-square-bracket[45,46] ident[46,60] delim[60,61] delim[61,62] string[62,89|63,88] right-square-bracket[89,90] comma[90,91] left-square-bracket[91,92] ident[92,106] delim[106,107] delim[107,108] string[108,135|109,134] right-square-bracket[135,136] left-square-bracket[136,137] ident[137,151] delim[151,152] delim[152,153] string[153,180|154,179] right-square-bracket[180,181] comma[181,182] left-square-bracket[182,183] ident[183,197] delim[197,198] delim[198,199] string[199,226|200,225] right-square-bracket[226,227] left-square-bracket[227,228] ident[228,242] delim[242,243] delim[243,244] string[244,271|245,270] right-square-bracket[271,272] comma[272,273] left-square-bracket[273,274] ident[274,288] delim[288,289] delim[289,290] string[290,317|291,316] right-square-bracket[317,318] left-square-bracket[318,319] ident[319,333] delim[333,334] delim[334,335] string[335,362|336,361] right-square-bracket[362,363] left-curly-bracket[363,364] ident[364,369] colon[369,370] ident[370,373] right-curly-bracket[373,374] end=374
```

## parses: tree

```
Stylesheet[0,374]
  rules: QualifiedRule[0,374] block[363,374]
    prelude[0]: SimpleBlock[0,45] value="["
      value[0]: Ident[1,15] value="data-weird-foo"
      value[1]: Delim[15,16] value="*"
      value[2]: Delim[16,17] value="="
      value[3]: String[17,44] value="foo1=weirder foo2=weirder" value[18,43]
    prelude[1]: SimpleBlock[45,90] value="["
      value[0]: Ident[46,60] value="data-weird-bar"
      value[1]: Delim[60,61] value="*"
      value[2]: Delim[61,62] value="="
      value[3]: String[62,89] value="bar1=weirder bar2=weirder" value[63,88]
    prelude[2]: Comma[90,91] value=","
    prelude[3]: SimpleBlock[91,136] value="["
      value[0]: Ident[92,106] value="data-weird-foo"
      value[1]: Delim[106,107] value="^"
      value[2]: Delim[107,108] value="="
      value[3]: String[108,135] value="foo1=weirder foo2=weirder" value[109,134]
    prelude[4]: SimpleBlock[136,181] value="["
      value[0]: Ident[137,151] value="data-weird-bar"
      value[1]: Delim[151,152] value="^"
      value[2]: Delim[152,153] value="="
      value[3]: String[153,180] value="bar1=weirder bar2=weirder" value[154,179]
    prelude[5]: Comma[181,182] value=","
    prelude[6]: SimpleBlock[182,227] value="["
      value[0]: Ident[183,197] value="data-weird-foo"
      value[1]: Delim[197,198] value="$"
      value[2]: Delim[198,199] value="="
      value[3]: String[199,226] value="foo1=weirder foo2=weirder" value[200,225]
    prelude[7]: SimpleBlock[227,272] value="["
      value[0]: Ident[228,242] value="data-weird-bar"
      value[1]: Delim[242,243] value="$"
      value[2]: Delim[243,244] value="="
      value[3]: String[244,271] value="bar1=weirder bar2=weirder" value[245,270]
    prelude[8]: Comma[272,273] value=","
    prelude[9]: SimpleBlock[273,318] value="["
      value[0]: Ident[274,288] value="data-weird-foo"
      value[1]: Delim[288,289] value="|"
      value[2]: Delim[289,290] value="="
      value[3]: String[290,317] value="foo1=weirder foo2=weirder" value[291,316]
    prelude[10]: SimpleBlock[318,363] value="["
      value[0]: Ident[319,333] value="data-weird-bar"
      value[1]: Delim[333,334] value="|"
      value[2]: Delim[334,335] value="="
      value[3]: String[335,362] value="bar1=weirder bar2=weirder" value[336,361]
    declarations: Declaration[364,373] name="color" name[364,369] value[370,373]
      value: Ident[370,373] value="red"
```

## prints {"mode":"beautify"}: code

```
[data-weird-foo*="foo1=weirder foo2=weirder"][data-weird-bar*="bar1=weirder bar2=weirder"],
[data-weird-foo^="foo1=weirder foo2=weirder"][data-weird-bar^="bar1=weirder bar2=weirder"],
[data-weird-foo$="foo1=weirder foo2=weirder"][data-weird-bar$="bar1=weirder bar2=weirder"],
[data-weird-foo|="foo1=weirder foo2=weirder"][data-weird-bar|="bar1=weirder bar2=weirder"] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[data-weird-foo$="foo1=weirder foo2=weirder"][data-weird-bar$="bar1=weirder bar2=weirder"],[data-weird-foo*="foo1=weirder foo2=weirder"][data-weird-bar*="bar1=weirder bar2=weirder"],[data-weird-foo^="foo1=weirder foo2=weirder"][data-weird-bar^="bar1=weirder bar2=weirder"],[data-weird-foo|="foo1=weirder foo2=weirder"][data-weird-bar|="bar1=weirder bar2=weirder"]{color:red}
```

## prints {"mode":"copy"}: code

```
[data-weird-foo*="foo1=weirder foo2=weirder"][data-weird-bar*="bar1=weirder bar2=weirder"],[data-weird-foo^="foo1=weirder foo2=weirder"][data-weird-bar^="bar1=weirder bar2=weirder"],[data-weird-foo$="foo1=weirder foo2=weirder"][data-weird-bar$="bar1=weirder bar2=weirder"],[data-weird-foo|="foo1=weirder foo2=weirder"][data-weird-bar|="bar1=weirder bar2=weirder"]{color:red}
```
