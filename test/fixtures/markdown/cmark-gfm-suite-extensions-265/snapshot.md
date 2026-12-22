## tokenizes: tokens

```
enter:paragraph[0,156] enter:chunk-text[0,155] enter:data[0,44] exit:data[0,44] enter:character-escape[44,46] exit:character-escape[44,46] enter:data[46,50] exit:data[46,50] enter:character-escape[50,52] exit:character-escape[50,52] enter:data[52,61] exit:data[52,61] enter:character-escape[61,63] exit:character-escape[61,63] enter:data[63,81] exit:data[63,81] enter:code-text[81,99] enter:code-text-sequence[81,82] exit:code-text-sequence[81,82] enter:code-text-data[82,98] exit:code-text-data[82,98] enter:code-text-sequence[98,99] exit:code-text-sequence[98,99] exit:code-text[81,99] enter:data[99,109] exit:data[99,109] enter:emphasis[109,120] enter:attention-sequence[109,110] exit:attention-sequence[109,110] enter:chunk-text[110,119] enter:strong[110,119] enter:attention-sequence[110,112] exit:attention-sequence[110,112] enter:chunk-text[112,117] enter:code-text[112,117] enter:code-text-sequence[112,113] exit:code-text-sequence[112,113] enter:code-text-data[113,116] exit:code-text-data[113,116] enter:code-text-sequence[116,117] exit:code-text-sequence[116,117] exit:code-text[112,117] exit:chunk-text[112,117] enter:attention-sequence[117,119] exit:attention-sequence[117,119] exit:strong[110,119] exit:chunk-text[110,119] enter:attention-sequence[119,120] exit:attention-sequence[119,120] exit:emphasis[109,120] enter:data[120,121] exit:data[120,121] enter:character-escape[121,123] exit:character-escape[121,123] enter:data[123,140] exit:data[123,140] enter:strong[140,155] enter:attention-sequence[140,142] exit:attention-sequence[140,142] enter:chunk-text[142,153] enter:character-escape[142,144] exit:character-escape[142,144] enter:data[144,151] exit:data[144,151] enter:character-escape[151,153] exit:character-escape[151,153] exit:chunk-text[142,153] enter:attention-sequence[153,155] exit:attention-sequence[153,155] exit:strong[140,155] exit:chunk-text[0,155] exit:paragraph[0,156] end=156
```

## parses: tree

```
Root[0,156]
  children: Paragraph[0,156]
    children[0]: Text[0,9] value="| a | b |"
    children[1]: Text[9,10] value="\n"
    children[2]: Text[10,23] value="| --- | --- |"
    children[3]: Text[23,24] value="\n"
    children[4]: Text[24,44] value="| Escaped pipes are "
    children[5]: Text[44,46] value="|"
    children[6]: Text[46,50] value="okay"
    children[7]: Text[50,52] value="|"
    children[8]: Text[52,61] value=". | Like "
    children[9]: Text[61,63] value="|"
    children[10]: Text[63,71] value=" this. |"
    children[11]: Text[71,72] value="\n"
    children[12]: Text[72,81] value="| Within "
    children[13]: InlineCode[81,99] value="\\|code\\| is okay"
    children[14]: Text[99,106] value=" too. |"
    children[15]: Text[106,107] value="\n"
    children[16]: Text[107,109] value="| "
    children[17]: Emphasis[109,120] underscore
      children: Strong[110,119]
        children: InlineCode[112,117] value="c\\|"
    children[18]: Text[120,121] value=" "
    children[19]: Text[121,123] value="|"
    children[20]: Text[123,131] value=" complex"
    children[21]: Text[131,132] value="\n"
    children[22]: Text[132,140] value="| don't "
    children[23]: Strong[140,155]
      children[0]: Text[142,144] value="_"
      children[1]: Text[144,151] value="reparse"
      children[2]: Text[151,153] value="_"
```

## prints {"mode":"beautify"}: code

```
| a | b |
| --- | --- |
| Escaped pipes are \|okay\|. | Like \| this. |
| Within `\|code\| is okay` too. |
| _**`c\|`**_ \| complex
| don't **\_reparse\_**
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
| a | b |
| --- | --- |
| Escaped pipes are \|okay\|. | Like \| this. |
| Within `\|code\| is okay` too. |  |
| _**`c\|`**_ \| complex |  |
| don't **\_reparse\_** |  |
```

## prints {"mode":"copy"}: code

```
| a | b |
| --- | --- |
| Escaped pipes are \|okay\|. | Like \| this. |
| Within `\|code\| is okay` too. |
| _**`c\|`**_ \| complex
| don't **\_reparse\_**

```
