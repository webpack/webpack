## tokenizes: tokens

```
enter:paragraph[0,45] enter:chunk-text[0,44] enter:data[0,30] exit:data[0,30] enter:character-escape[30,32] exit:character-escape[30,32] enter:data[32,35] exit:data[32,35] enter:character-escape[35,37] exit:character-escape[35,37] enter:data[37,40] exit:data[37,40] enter:character-escape[40,42] exit:character-escape[40,42] enter:data[42,44] exit:data[42,44] exit:chunk-text[0,44] exit:paragraph[0,45] enter:line-ending-blank[45,46] exit:line-ending-blank[45,46] enter:paragraph[46,106] enter:chunk-text[46,105] enter:data[46,68] exit:data[46,68] enter:code-text[68,72] enter:code-text-sequence[68,69] exit:code-text-sequence[68,69] enter:code-text-data[69,71] exit:code-text-data[69,71] enter:code-text-sequence[71,72] exit:code-text-sequence[71,72] exit:code-text[68,72] enter:data[72,75] exit:data[72,75] enter:code-text[75,81] enter:code-text-sequence[75,76] exit:code-text-sequence[75,76] enter:code-text-data[76,80] exit:code-text-data[76,80] enter:code-text-sequence[80,81] exit:code-text-sequence[80,81] exit:code-text[75,81] enter:data[81,86] exit:data[81,86] enter:code-text[86,92] enter:code-text-sequence[86,87] exit:code-text-sequence[86,87] enter:code-text-data[87,91] exit:code-text-data[87,91] enter:code-text-sequence[91,92] exit:code-text-sequence[91,92] exit:code-text[86,92] enter:data[92,95] exit:data[92,95] enter:code-text[95,103] enter:code-text-sequence[95,96] exit:code-text-sequence[95,96] enter:code-text-data[96,102] exit:code-text-data[96,102] enter:code-text-sequence[102,103] exit:code-text-sequence[102,103] exit:code-text[95,103] enter:data[103,105] exit:data[103,105] exit:chunk-text[46,105] exit:paragraph[46,106] enter:line-ending-blank[106,107] exit:line-ending-blank[106,107] enter:paragraph[107,160] enter:chunk-text[107,159] enter:data[107,137] exit:data[107,137] enter:code-text[137,156] enter:code-text-sequence[137,138] exit:code-text-sequence[137,138] enter:code-text-data[138,155] exit:code-text-data[138,155] enter:code-text-sequence[155,156] exit:code-text-sequence[155,156] exit:code-text[137,156] enter:data[156,159] exit:data[156,159] exit:chunk-text[107,159] exit:paragraph[107,160] end=160
```

## parses: tree

```
Root[0,160]
  children[0]: Paragraph[0,45]
    children[0]: Text[0,13] value="| a | b | c |"
    children[1]: Text[13,14] value="\n"
    children[2]: Text[14,27] value="|:--|:-:|--:|"
    children[3]: Text[27,28] value="\n"
    children[4]: Text[28,30] value="| "
    children[5]: Text[30,32] value="|"
    children[6]: Text[32,35] value=" | "
    children[7]: Text[35,37] value="|"
    children[8]: Text[37,40] value=" | "
    children[9]: Text[40,42] value="|"
    children[10]: Text[42,44] value=" |"
  children[1]: Paragraph[46,106]
    children[0]: Text[46,55] value="| a | b |"
    children[1]: Text[55,56] value="\n"
    children[2]: Text[56,65] value="|:--|:-:|"
    children[3]: Text[65,66] value="\n"
    children[4]: Text[66,68] value="| "
    children[5]: InlineCode[68,72] value="\\|"
    children[6]: Text[72,75] value=" | "
    children[7]: InlineCode[75,81] value="\\\\\\|"
    children[8]: Text[81,83] value=" |"
    children[9]: Text[83,84] value="\n"
    children[10]: Text[84,86] value="| "
    children[11]: InlineCode[86,92] value="\\|\\|"
    children[12]: Text[92,95] value=" | "
    children[13]: InlineCode[95,103] value="\\\\\\\\\\|"
    children[14]: Text[103,105] value=" |"
  children[2]: Paragraph[107,160]
    children[0]: Text[107,120] value="| a   | b   |"
    children[1]: Text[120,121] value="\n"
    children[2]: Text[121,134] value="| --- | --- |"
    children[3]: Text[134,135] value="\n"
    children[4]: Text[135,137] value="| "
    children[5]: InlineCode[137,156] value="not | inline code"
    children[6]: Text[156,159] value="  |"
```

## prints {"mode":"beautify"}: code

```
| a | b | c |
|:--|:-:|--:|
| \| | \| | \| |

| a | b |
|:--|:-:|
| `\|` | `\\\|` |
| `\|\|` | `\\\\\|` |

| a   | b   |
| --- | --- |
| `not | inline code`  |
```

## prints {"mode":"beautify","dialect":"gfm","frontmatter":true}: code

```
| a | b | c |
| :--- | :---: | ---: |
| \| | \| | \| |

| a | b |
| :--- | :---: |
| `\|` | `\\\|` |
| `\|\|` | `\\\\\|` |

| a | b |
| --- | --- |
| `not | inline code` |
```

## prints {"mode":"minify","dialect":"gfm","frontmatter":true}: code

```
| a | b | c |
| :--- | :---: | ---: |
| \| | \| | \| |

| a | b |
| :--- | :---: |
| `\|` | `\\\|` |
| `\|\|` | `\\\\\|` |

| a | b |
| --- | --- |
| `not | inline code` |
```

## prints {"mode":"copy"}: code

```
| a | b | c |
|:--|:-:|--:|
| \| | \| | \| |

| a | b |
|:--|:-:|
| `\|` | `\\\|` |
| `\|\|` | `\\\\\|` |

| a   | b   |
| --- | --- |
| `not | inline code`  |

```
