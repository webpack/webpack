## tokenizes: tokens

```
enter:paragraph[0,44] enter:chunk-text[0,43] enter:data[0,11] exit:data[0,11] enter:code-text[11,15] enter:code-text-sequence[11,12] exit:code-text-sequence[11,12] enter:code-text-data[12,14] exit:code-text-data[12,14] enter:code-text-sequence[14,15] exit:code-text-sequence[14,15] exit:code-text[11,15] enter:data[15,37] exit:data[15,37] enter:code-text[37,41] enter:code-text-sequence[37,38] exit:code-text-sequence[37,38] enter:code-text-data[38,40] exit:code-text-data[38,40] enter:code-text-sequence[40,41] exit:code-text-sequence[40,41] exit:code-text[37,41] enter:data[41,43] exit:data[41,43] exit:chunk-text[0,43] exit:paragraph[0,44] enter:line-ending-blank[44,45] exit:line-ending-blank[44,45] enter:line-ending-blank[45,46] exit:line-ending-blank[45,46] enter:paragraph[46,92] enter:chunk-text[46,91] enter:data[46,57] exit:data[46,57] enter:code-text[57,62] enter:code-text-sequence[57,58] exit:code-text-sequence[57,58] enter:code-text-data[58,61] exit:code-text-data[58,61] enter:code-text-sequence[61,62] exit:code-text-sequence[61,62] exit:code-text[57,62] enter:data[62,84] exit:data[62,84] enter:code-text[84,89] enter:code-text-sequence[84,85] exit:code-text-sequence[84,85] enter:code-text-data[85,88] exit:code-text-data[85,88] enter:code-text-sequence[88,89] exit:code-text-sequence[88,89] exit:code-text[84,89] enter:data[89,91] exit:data[89,91] exit:chunk-text[46,91] exit:paragraph[46,92] enter:line-ending-blank[92,93] exit:line-ending-blank[92,93] enter:line-ending-blank[93,94] exit:line-ending-blank[93,94] enter:paragraph[94,158] enter:chunk-text[94,157] enter:data[94,111] exit:data[94,111] enter:code-text[111,119] enter:code-text-sequence[111,112] exit:code-text-sequence[111,112] enter:code-text-data[112,118] exit:code-text-data[112,118] enter:code-text-sequence[118,119] exit:code-text-sequence[118,119] exit:code-text[111,119] enter:data[119,147] exit:data[119,147] enter:code-text[147,155] enter:code-text-sequence[147,148] exit:code-text-sequence[147,148] enter:code-text-data[148,154] exit:code-text-data[148,154] enter:code-text-sequence[154,155] exit:code-text-sequence[154,155] exit:code-text[147,155] enter:data[155,157] exit:data[155,157] exit:chunk-text[94,157] exit:paragraph[94,158] enter:line-ending-blank[158,159] exit:line-ending-blank[158,159] enter:line-ending-blank[159,160] exit:line-ending-blank[159,160] enter:paragraph[160,208] enter:chunk-text[160,207] enter:data[160,171] exit:data[160,171] enter:code-text[171,177] enter:code-text-sequence[171,172] exit:code-text-sequence[171,172] enter:code-text-data[172,176] exit:code-text-data[172,176] enter:code-text-sequence[176,177] exit:code-text-sequence[176,177] exit:code-text[171,177] enter:data[177,199] exit:data[177,199] enter:code-text[199,205] enter:code-text-sequence[199,200] exit:code-text-sequence[199,200] enter:code-text-data[200,204] exit:code-text-data[200,204] enter:code-text-sequence[204,205] exit:code-text-sequence[204,205] exit:code-text[199,205] enter:data[205,207] exit:data[205,207] exit:chunk-text[160,207] exit:paragraph[160,208] end=208
```

## parses: tree

```
Root[0,208]
  children[0]: Paragraph[0,44]
    children[0]: Text[0,11] value="| Single | "
    children[1]: InlineCode[11,15] value="\\|"
    children[2]: Text[15,17] value=" |"
    children[3]: Text[17,18] value="\n"
    children[4]: Text[18,25] value="|--|--|"
    children[5]: Text[25,26] value="\n"
    children[6]: Text[26,37] value="| Single | "
    children[7]: InlineCode[37,41] value="\\|"
    children[8]: Text[41,43] value=" |"
  children[1]: Paragraph[46,92]
    children[0]: Text[46,57] value="| Double | "
    children[1]: InlineCode[57,62] value="\\\\|"
    children[2]: Text[62,64] value=" |"
    children[3]: Text[64,65] value="\n"
    children[4]: Text[65,72] value="|--|--|"
    children[5]: Text[72,73] value="\n"
    children[6]: Text[73,84] value="| Double | "
    children[7]: InlineCode[84,89] value="\\\\|"
    children[8]: Text[89,91] value=" |"
  children[2]: Paragraph[94,158]
    children[0]: Text[94,111] value="| Double Twice | "
    children[1]: InlineCode[111,119] value="\\\\|\\\\|"
    children[2]: Text[119,121] value=" |"
    children[3]: Text[121,122] value="\n"
    children[4]: Text[122,129] value="|--|--|"
    children[5]: Text[129,130] value="\n"
    children[6]: Text[130,147] value="| Double Twice | "
    children[7]: InlineCode[147,155] value="\\\\|\\\\|"
    children[8]: Text[155,157] value=" |"
  children[3]: Paragraph[160,208]
    children[0]: Text[160,171] value="| Triple | "
    children[1]: InlineCode[171,177] value="\\\\\\|"
    children[2]: Text[177,179] value=" |"
    children[3]: Text[179,180] value="\n"
    children[4]: Text[180,187] value="|--|--|"
    children[5]: Text[187,188] value="\n"
    children[6]: Text[188,199] value="| Triple | "
    children[7]: InlineCode[199,205] value="\\\\\\|"
    children[8]: Text[205,207] value=" |"
```

## prints {"mode":"beautify"}: code

```
| Single | `\|` |
|--|--|
| Single | `\|` |

| Double | `\\|` |
|--|--|
| Double | `\\|` |

| Double Twice | `\\|\\|` |
|--|--|
| Double Twice | `\\|\\|` |

| Triple | `\\\|` |
|--|--|
| Triple | `\\\|` |
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
| Single | `\|` |
| --- | --- |
| Single | `\|` |

| Double | `\\|` |
    |--|--|
| Double | `\\|` |

| Double Twice | `\\|\\|` |
    |--|--|
| Double Twice | `\\|\\|` |

| Triple | `\\\|` |
| --- | --- |
| Triple | `\\\|` |
```

## prints {"mode":"copy"}: code

```
| Single | `\|` |
|--|--|
| Single | `\|` |


| Double | `\\|` |
|--|--|
| Double | `\\|` |


| Double Twice | `\\|\\|` |
|--|--|
| Double Twice | `\\|\\|` |


| Triple | `\\\|` |
|--|--|
| Triple | `\\\|` |

```
