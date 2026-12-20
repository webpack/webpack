## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,15] delim[15,16] delim[16,17] string[17,31|18,30] right-square-bracket[31,32] left-square-bracket[32,33] ident[33,47] delim[47,48] delim[48,49] string[49,63|50,62] right-square-bracket[63,64] comma[64,65] left-square-bracket[65,66] ident[66,80] delim[80,81] delim[81,82] string[82,96|83,95] right-square-bracket[96,97] left-square-bracket[97,98] ident[98,112] delim[112,113] delim[113,114] string[114,128|115,127] right-square-bracket[128,129] comma[129,130] left-square-bracket[130,131] ident[131,145] delim[145,146] delim[146,147] string[147,161|148,160] right-square-bracket[161,162] left-square-bracket[162,163] ident[163,177] delim[177,178] delim[178,179] string[179,193|180,192] right-square-bracket[193,194] comma[194,195] left-square-bracket[195,196] ident[196,210] delim[210,211] delim[211,212] string[212,226|213,225] right-square-bracket[226,227] left-square-bracket[227,228] ident[228,242] delim[242,243] delim[243,244] string[244,258|245,257] right-square-bracket[258,259] left-curly-bracket[259,260] ident[260,265] colon[265,266] ident[266,269] right-curly-bracket[269,270] end=270
```

## parses: tree

```
Stylesheet[0,270]
  rules: QualifiedRule[0,270] block[259,270]
    prelude[0]: SimpleBlock[0,32] value="["
      value[0]: Ident[1,15] value="data-weird-foo"
      value[1]: Delim[15,16] value="*"
      value[2]: Delim[16,17] value="="
      value[3]: String[17,31] value="foo2=weirder" value[18,30]
    prelude[1]: SimpleBlock[32,64] value="["
      value[0]: Ident[33,47] value="data-weird-bar"
      value[1]: Delim[47,48] value="*"
      value[2]: Delim[48,49] value="="
      value[3]: String[49,63] value="bar2=weirder" value[50,62]
    prelude[2]: Comma[64,65] value=","
    prelude[3]: SimpleBlock[65,97] value="["
      value[0]: Ident[66,80] value="data-weird-foo"
      value[1]: Delim[80,81] value="^"
      value[2]: Delim[81,82] value="="
      value[3]: String[82,96] value="foo2=weirder" value[83,95]
    prelude[4]: SimpleBlock[97,129] value="["
      value[0]: Ident[98,112] value="data-weird-bar"
      value[1]: Delim[112,113] value="^"
      value[2]: Delim[113,114] value="="
      value[3]: String[114,128] value="bar2=weirder" value[115,127]
    prelude[5]: Comma[129,130] value=","
    prelude[6]: SimpleBlock[130,162] value="["
      value[0]: Ident[131,145] value="data-weird-foo"
      value[1]: Delim[145,146] value="$"
      value[2]: Delim[146,147] value="="
      value[3]: String[147,161] value="foo2=weirder" value[148,160]
    prelude[7]: SimpleBlock[162,194] value="["
      value[0]: Ident[163,177] value="data-weird-bar"
      value[1]: Delim[177,178] value="$"
      value[2]: Delim[178,179] value="="
      value[3]: String[179,193] value="bar2=weirder" value[180,192]
    prelude[8]: Comma[194,195] value=","
    prelude[9]: SimpleBlock[195,227] value="["
      value[0]: Ident[196,210] value="data-weird-foo"
      value[1]: Delim[210,211] value="|"
      value[2]: Delim[211,212] value="="
      value[3]: String[212,226] value="foo2=weirder" value[213,225]
    prelude[10]: SimpleBlock[227,259] value="["
      value[0]: Ident[228,242] value="data-weird-bar"
      value[1]: Delim[242,243] value="|"
      value[2]: Delim[243,244] value="="
      value[3]: String[244,258] value="bar2=weirder" value[245,257]
    declarations: Declaration[260,269] name="color" name[260,265] value[266,269]
      value: Ident[266,269] value="red"
```

## prints {"mode":"beautify"}: code

```
[data-weird-foo*="foo2=weirder"][data-weird-bar*="bar2=weirder"],
[data-weird-foo^="foo2=weirder"][data-weird-bar^="bar2=weirder"],
[data-weird-foo$="foo2=weirder"][data-weird-bar$="bar2=weirder"],
[data-weird-foo|="foo2=weirder"][data-weird-bar|="bar2=weirder"] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[data-weird-foo$="foo2=weirder"][data-weird-bar$="bar2=weirder"],[data-weird-foo*="foo2=weirder"][data-weird-bar*="bar2=weirder"],[data-weird-foo^="foo2=weirder"][data-weird-bar^="bar2=weirder"],[data-weird-foo|="foo2=weirder"][data-weird-bar|="bar2=weirder"]{color:red}
```

## prints {"mode":"copy"}: code

```
[data-weird-foo*="foo2=weirder"][data-weird-bar*="bar2=weirder"],[data-weird-foo^="foo2=weirder"][data-weird-bar^="bar2=weirder"],[data-weird-foo$="foo2=weirder"][data-weird-bar$="bar2=weirder"],[data-weird-foo|="foo2=weirder"][data-weird-bar|="bar2=weirder"]{color:red}
```
