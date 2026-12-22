## tokenizes: tokens

```
enter:paragraph[0,592] enter:chunk-text[0,591] enter:data[0,72] exit:data[0,72] enter:code-text[72,75] enter:code-text-sequence[72,73] exit:code-text-sequence[72,73] enter:code-text-data[73,74] exit:code-text-data[73,74] enter:code-text-sequence[74,75] exit:code-text-sequence[74,75] exit:code-text[72,75] enter:data[75,100] exit:data[75,100] enter:code-text[100,104] enter:code-text-sequence[100,101] exit:code-text-sequence[100,101] enter:code-text-data[101,103] exit:code-text-data[101,103] enter:code-text-sequence[103,104] exit:code-text-sequence[103,104] exit:code-text[100,104] enter:data[104,128] exit:data[104,128] enter:code-text[128,132] enter:code-text-sequence[128,129] exit:code-text-sequence[128,129] enter:code-text-data[129,131] exit:code-text-data[129,131] enter:code-text-sequence[131,132] exit:code-text-sequence[131,132] exit:code-text[128,132] enter:data[132,156] exit:data[132,156] enter:code-text[156,163] enter:code-text-sequence[156,157] exit:code-text-sequence[156,157] enter:code-text-data[157,162] exit:code-text-data[157,162] enter:code-text-sequence[162,163] exit:code-text-sequence[162,163] exit:code-text[156,163] enter:data[163,184] exit:data[163,184] enter:code-text[184,194] enter:code-text-sequence[184,185] exit:code-text-sequence[184,185] enter:code-text-data[185,193] exit:code-text-data[185,193] enter:code-text-sequence[193,194] exit:code-text-sequence[193,194] exit:code-text[184,194] enter:data[194,212] exit:data[194,212] enter:code-text[212,216] enter:code-text-sequence[212,213] exit:code-text-sequence[212,213] enter:code-text-data[213,215] exit:code-text-data[213,215] enter:code-text-sequence[215,216] exit:code-text-sequence[215,216] exit:code-text[212,216] enter:data[216,240] exit:data[216,240] enter:code-text[240,247] enter:code-text-sequence[240,241] exit:code-text-sequence[240,241] enter:code-text-data[241,246] exit:code-text-data[241,246] enter:code-text-sequence[246,247] exit:code-text-sequence[246,247] exit:code-text[240,247] enter:data[247,268] exit:data[247,268] enter:code-text[268,274] enter:code-text-sequence[268,269] exit:code-text-sequence[268,269] enter:code-text-data[269,273] exit:code-text-data[269,273] enter:code-text-sequence[273,274] exit:code-text-sequence[273,274] exit:code-text[268,274] enter:data[274,296] exit:data[274,296] enter:code-text[296,301] enter:code-text-sequence[296,297] exit:code-text-sequence[296,297] enter:code-text-data[297,300] exit:code-text-data[297,300] enter:code-text-sequence[300,301] exit:code-text-sequence[300,301] exit:code-text[296,301] enter:data[301,324] exit:data[301,324] enter:code-text[324,330] enter:code-text-sequence[324,325] exit:code-text-sequence[324,325] enter:code-text-data[325,329] exit:code-text-data[325,329] enter:code-text-sequence[329,330] exit:code-text-sequence[329,330] exit:code-text[324,330] enter:data[330,352] exit:data[330,352] enter:code-text[352,359] enter:code-text-sequence[352,353] exit:code-text-sequence[352,353] enter:code-text-data[353,358] exit:code-text-data[353,358] enter:code-text-sequence[358,359] exit:code-text-sequence[358,359] exit:code-text[352,359] enter:data[359,380] exit:data[359,380] enter:code-text[380,388] enter:code-text-sequence[380,381] exit:code-text-sequence[380,381] enter:code-text-data[381,387] exit:code-text-data[381,387] enter:code-text-sequence[387,388] exit:code-text-sequence[387,388] exit:code-text[380,388] enter:data[388,417] exit:data[388,417] enter:character-escape[417,419] exit:character-escape[417,419] enter:data[419,444] exit:data[419,444] enter:character-escape[444,446] exit:character-escape[444,446] enter:data[446,471] exit:data[446,471] enter:character-escape[471,473] exit:character-escape[471,473] enter:character-escape[473,475] exit:character-escape[473,475] enter:data[475,501] exit:data[475,501] enter:character-escape[501,503] exit:character-escape[501,503] enter:data[503,529] exit:data[503,529] enter:character-escape[529,531] exit:character-escape[529,531] enter:data[531,557] exit:data[531,557] enter:character-escape[557,559] exit:character-escape[557,559] enter:character-escape[559,561] exit:character-escape[559,561] enter:data[561,587] exit:data[561,587] enter:character-escape[587,589] exit:character-escape[587,589] enter:data[589,591] exit:data[589,591] exit:chunk-text[0,591] exit:paragraph[0,592] end=592
```

## parses: tree

```
Root[0,592]
  children: Paragraph[0,592]
    children[0]: Text[0,27] value="| Description | Test case |"
    children[1]: Text[27,28] value="\n"
    children[2]: Text[28,55] value="|-------------|-----------|"
    children[3]: Text[55,56] value="\n"
    children[4]: Text[56,72] value="| Single      | "
    children[5]: InlineCode[72,75] value="\\"
    children[6]: Text[75,83] value="       |"
    children[7]: Text[83,84] value="\n"
    children[8]: Text[84,100] value="| Double      | "
    children[9]: InlineCode[100,104] value="\\\\"
    children[10]: Text[104,111] value="      |"
    children[11]: Text[111,112] value="\n"
    children[12]: Text[112,128] value="| Basic test  | "
    children[13]: InlineCode[128,132] value="\\|"
    children[14]: Text[132,139] value="      |"
    children[15]: Text[139,140] value="\n"
    children[16]: Text[140,156] value="| Basic test 2| "
    children[17]: InlineCode[156,163] value="\\|\\|\\"
    children[18]: Text[163,167] value="   |"
    children[19]: Text[167,168] value="\n"
    children[20]: Text[168,184] value="| Basic test 3| "
    children[21]: InlineCode[184,194] value="x\\|y\\|z\\"
    children[22]: Text[194,195] value="|"
    children[23]: Text[195,196] value="\n"
    children[24]: Text[196,212] value="| Not pipe    | "
    children[25]: InlineCode[212,216] value="\\."
    children[26]: Text[216,223] value="      |"
    children[27]: Text[223,224] value="\n"
    children[28]: Text[224,240] value="| Combo       | "
    children[29]: InlineCode[240,247] value="\\.\\|\\"
    children[30]: Text[247,251] value="   |"
    children[31]: Text[251,252] value="\n"
    children[32]: Text[252,268] value="| Extra       | "
    children[33]: InlineCode[268,274] value="\\\\\\."
    children[34]: Text[274,279] value="    |"
    children[35]: Text[279,280] value="\n"
    children[36]: Text[280,296] value="| Wait, what? | "
    children[37]: InlineCode[296,301] value="\\\\|"
    children[38]: Text[301,307] value="     |"
    children[39]: Text[307,308] value="\n"
    children[40]: Text[308,324] value="| Wait, what? | "
    children[41]: InlineCode[324,330] value="\\\\\\|"
    children[42]: Text[330,335] value="    |"
    children[43]: Text[335,336] value="\n"
    children[44]: Text[336,352] value="| Wait, what? | "
    children[45]: InlineCode[352,359] value="\\\\\\\\|"
    children[46]: Text[359,363] value="   |"
    children[47]: Text[363,364] value="\n"
    children[48]: Text[364,380] value="| Wait, what? | "
    children[49]: InlineCode[380,388] value="\\\\\\\\\\|"
    children[50]: Text[388,391] value="  |"
    children[51]: Text[391,392] value="\n"
    children[52]: Text[392,417] value="| Wait, what? |          "
    children[53]: Text[417,419] value="|"
    children[54]: Text[419,420] value="\n"
    children[55]: Text[420,444] value="| Wait, what? |         "
    children[56]: Text[444,446] value="\\"
    children[57]: Text[446,447] value="|"
    children[58]: Text[447,448] value="\n"
    children[59]: Text[448,471] value="| Wait, what? |        "
    children[60]: Text[471,473] value="\\"
    children[61]: Text[473,475] value="|"
    children[62]: Text[475,476] value="\n"
    children[63]: Text[476,501] value="| Wait, what?x|          "
    children[64]: Text[501,503] value="|"
    children[65]: Text[503,504] value="x"
    children[66]: Text[504,505] value="\n"
    children[67]: Text[505,529] value="| Wait, what?x|         "
    children[68]: Text[529,531] value="\\"
    children[69]: Text[531,533] value="|x"
    children[70]: Text[533,534] value="\n"
    children[71]: Text[534,557] value="| Wait, what?x|        "
    children[72]: Text[557,559] value="\\"
    children[73]: Text[559,561] value="|"
    children[74]: Text[561,562] value="x"
    children[75]: Text[562,563] value="\n"
    children[76]: Text[563,587] value="| Direct trail|         "
    children[77]: Text[587,589] value="."
    children[78]: Text[589,591] value="|x"
```

## prints {"mode":"beautify"}: code

```
| Description | Test case |
|-------------|-----------|
| Single      | `\`       |
| Double      | `\\`      |
| Basic test  | `\|`      |
| Basic test 2| `\|\|\`   |
| Basic test 3| `x\|y\|z\`|
| Not pipe    | `\.`      |
| Combo       | `\.\|\`   |
| Extra       | `\\\.`    |
| Wait, what? | `\\|`     |
| Wait, what? | `\\\|`    |
| Wait, what? | `\\\\|`   |
| Wait, what? | `\\\\\|`  |
| Wait, what? |          \|
| Wait, what? |         \\|
| Wait, what? |        \\\|
| Wait, what?x|          \|x
| Wait, what?x|         \\|x
| Wait, what?x|        \\\|x
| Direct trail|         \.|x
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
| Description | Test case |
| --- | --- |
| Single | `\` |
| Double | `\\` |
| Basic test | `\|` |
| Basic test 2 | `\|\|\` |
| Basic test 3 | `x\|y\|z\` |
| Not pipe | `\.` |
| Combo | `\.\|\` |
| Extra | `\\\.` |
| Wait, what? | `\\ |
| Wait, what? | `\\\|` |
| Wait, what? | `\\\\ |
| Wait, what? | `\\\\\|` |
| Wait, what? | \| |
| Wait, what? | \\ |
| Wait, what? | \\\| |
| Wait, what?x | \|x |
| Wait, what?x | \\ |
| Wait, what?x | \\\|x |
| Direct trail | \. |
```

## prints {"mode":"copy"}: code

```
| Description | Test case |
|-------------|-----------|
| Single      | `\`       |
| Double      | `\\`      |
| Basic test  | `\|`      |
| Basic test 2| `\|\|\`   |
| Basic test 3| `x\|y\|z\`|
| Not pipe    | `\.`      |
| Combo       | `\.\|\`   |
| Extra       | `\\\.`    |
| Wait, what? | `\\|`     |
| Wait, what? | `\\\|`    |
| Wait, what? | `\\\\|`   |
| Wait, what? | `\\\\\|`  |
| Wait, what? |          \|
| Wait, what? |         \\|
| Wait, what? |        \\\|
| Wait, what?x|          \|x
| Wait, what?x|         \\|x
| Wait, what?x|        \\\|x
| Direct trail|         \.|x

```
