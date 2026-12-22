## tokenizes: tokens

```
enter:paragraph[0,98] enter:chunk-text[0,97] enter:data[0,26] exit:data[0,26] enter:character-escape[26,28] exit:character-escape[26,28] enter:data[28,31] exit:data[28,31] enter:code-text[31,35] enter:code-text-sequence[31,32] exit:code-text-sequence[31,32] enter:code-text-data[32,34] exit:code-text-data[32,34] enter:code-text-sequence[34,35] exit:code-text-sequence[34,35] exit:code-text[31,35] enter:data[35,40] exit:data[35,40] enter:character-escape[40,42] exit:character-escape[40,42] enter:character-escape[42,44] exit:character-escape[42,44] enter:data[44,47] exit:data[44,47] enter:code-text[47,53] enter:code-text-sequence[47,48] exit:code-text-sequence[47,48] enter:code-text-data[48,52] exit:code-text-data[48,52] enter:code-text-sequence[52,53] exit:code-text-sequence[52,53] exit:code-text[47,53] enter:data[53,58] exit:data[53,58] enter:character-escape[58,60] exit:character-escape[58,60] enter:data[60,63] exit:data[60,63] enter:code-text[63,67] enter:code-text-sequence[63,64] exit:code-text-sequence[63,64] enter:code-text-data[64,66] exit:code-text-data[64,66] enter:code-text-sequence[66,67] exit:code-text-sequence[66,67] exit:code-text[63,67] enter:data[67,72] exit:data[67,72] enter:character-escape[72,74] exit:character-escape[72,74] enter:data[74,77] exit:data[74,77] enter:code-text[77,81] enter:code-text-sequence[77,78] exit:code-text-sequence[77,78] enter:code-text-data[78,80] exit:code-text-data[78,80] enter:code-text-sequence[80,81] exit:code-text-sequence[80,81] exit:code-text[77,81] enter:data[81,91] exit:data[81,91] enter:code-text[91,95] enter:code-text-sequence[91,92] exit:code-text-sequence[91,92] enter:code-text-data[92,94] exit:code-text-data[92,94] enter:code-text-sequence[94,95] exit:code-text-sequence[94,95] exit:code-text[91,95] enter:data[95,97] exit:data[95,97] exit:chunk-text[0,97] exit:paragraph[0,98] enter:line-ending-blank[98,99] exit:line-ending-blank[98,99] enter:paragraph[99,107] enter:chunk-text[99,106] enter:character-escape[99,101] exit:character-escape[99,101] enter:data[101,102] exit:data[101,102] enter:code-text[102,106] enter:code-text-sequence[102,103] exit:code-text-sequence[102,103] enter:code-text-data[103,105] exit:code-text-data[103,105] enter:code-text-sequence[105,106] exit:code-text-sequence[105,106] exit:code-text[102,106] exit:chunk-text[99,106] exit:paragraph[99,107] enter:line-ending-blank[107,108] exit:line-ending-blank[107,108] enter:paragraph[108,120] enter:chunk-text[108,119] enter:character-escape[108,110] exit:character-escape[108,110] enter:character-escape[110,112] exit:character-escape[110,112] enter:data[112,113] exit:data[112,113] enter:code-text[113,119] enter:code-text-sequence[113,114] exit:code-text-sequence[113,114] enter:code-text-data[114,118] exit:code-text-data[114,118] enter:code-text-sequence[118,119] exit:code-text-sequence[118,119] exit:code-text[113,119] exit:chunk-text[108,119] exit:paragraph[108,120] enter:line-ending-blank[120,121] exit:line-ending-blank[120,121] enter:paragraph[121,129] enter:chunk-text[121,128] enter:character-escape[121,123] exit:character-escape[121,123] enter:data[123,124] exit:data[123,124] enter:code-text[124,128] enter:code-text-sequence[124,125] exit:code-text-sequence[124,125] enter:code-text-data[125,127] exit:code-text-data[125,127] enter:code-text-sequence[127,128] exit:code-text-sequence[127,128] exit:code-text[124,128] exit:chunk-text[121,128] exit:paragraph[121,129] enter:line-ending-blank[129,130] exit:line-ending-blank[129,130] enter:paragraph[130,138] enter:chunk-text[130,137] enter:character-escape[130,132] exit:character-escape[130,132] enter:data[132,133] exit:data[132,133] enter:code-text[133,137] enter:code-text-sequence[133,134] exit:code-text-sequence[133,134] enter:code-text-data[134,136] exit:code-text-data[134,136] enter:code-text-sequence[136,137] exit:code-text-sequence[136,137] exit:code-text[133,137] exit:chunk-text[130,137] exit:paragraph[130,138] enter:line-ending-blank[138,139] exit:line-ending-blank[138,139] enter:paragraph[139,147] enter:chunk-text[139,146] enter:data[139,142] exit:data[139,142] enter:code-text[142,146] enter:code-text-sequence[142,143] exit:code-text-sequence[142,143] enter:code-text-data[143,145] exit:code-text-data[143,145] enter:code-text-sequence[145,146] exit:code-text-sequence[145,146] exit:code-text[142,146] exit:chunk-text[139,146] exit:paragraph[139,147] end=147
```

## parses: tree

```
Root[0,147]
  children[0]: Paragraph[0,98]
    children[0]: Text[0,9] value="| a | b |"
    children[1]: Text[9,10] value="\n"
    children[2]: Text[10,23] value="| --- | --- |"
    children[3]: Text[23,24] value="\n"
    children[4]: Text[24,26] value="| "
    children[5]: Text[26,28] value="\\"
    children[6]: Text[28,31] value=" | "
    children[7]: InlineCode[31,35] value="\\\\"
    children[8]: Text[35,37] value=" |"
    children[9]: Text[37,38] value="\n"
    children[10]: Text[38,40] value="| "
    children[11]: Text[40,42] value="\\"
    children[12]: Text[42,44] value="\\"
    children[13]: Text[44,47] value=" | "
    children[14]: InlineCode[47,53] value="\\\\\\\\"
    children[15]: Text[53,55] value=" |"
    children[16]: Text[55,56] value="\n"
    children[17]: Text[56,58] value="| "
    children[18]: Text[58,60] value="_"
    children[19]: Text[60,63] value=" | "
    children[20]: InlineCode[63,67] value="\\_"
    children[21]: Text[67,69] value=" |"
    children[22]: Text[69,70] value="\n"
    children[23]: Text[70,72] value="| "
    children[24]: Text[72,74] value="|"
    children[25]: Text[74,77] value=" | "
    children[26]: InlineCode[77,81] value="\\|"
    children[27]: Text[81,83] value=" |"
    children[28]: Text[83,84] value="\n"
    children[29]: Text[84,91] value="| \\a | "
    children[30]: InlineCode[91,95] value="\\a"
    children[31]: Text[95,97] value=" |"
  children[1]: Paragraph[99,107]
    children[0]: Text[99,101] value="\\"
    children[1]: Text[101,102] value=" "
    children[2]: InlineCode[102,106] value="\\\\"
  children[2]: Paragraph[108,120]
    children[0]: Text[108,110] value="\\"
    children[1]: Text[110,112] value="\\"
    children[2]: Text[112,113] value=" "
    children[3]: InlineCode[113,119] value="\\\\\\\\"
  children[3]: Paragraph[121,129]
    children[0]: Text[121,123] value="_"
    children[1]: Text[123,124] value=" "
    children[2]: InlineCode[124,128] value="\\_"
  children[4]: Paragraph[130,138]
    children[0]: Text[130,132] value="|"
    children[1]: Text[132,133] value=" "
    children[2]: InlineCode[133,137] value="\\|"
  children[5]: Paragraph[139,147]
    children[0]: Text[139,142] value="\\a "
    children[1]: InlineCode[142,146] value="\\a"
```

## prints {"mode":"beautify"}: code

```
| a | b |
| --- | --- |
| \\ | `\\` |
| \\\\ | `\\\\` |
| \_ | `\_` |
| \| | `\|` |
| \a | `\a` |

\\ `\\`

\\\\ `\\\\`

\_ `\_`

\| `\|`

\a `\a`
```

## prints {"mode":"copy"}: code

```
| a | b |
| --- | --- |
| \\ | `\\` |
| \\\\ | `\\\\` |
| \_ | `\_` |
| \| | `\|` |
| \a | `\a` |

\\ `\\`

\\\\ `\\\\`

\_ `\_`

\| `\|`

\a `\a`

```
