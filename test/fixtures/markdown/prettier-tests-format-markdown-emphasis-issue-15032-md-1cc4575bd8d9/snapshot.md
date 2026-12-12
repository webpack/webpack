## tokenizes: tokens

```
enter:paragraph[0,43] enter:chunk-text[0,42] enter:data[0,7] exit:data[0,7] enter:strong[7,32] enter:attention-sequence[7,9] exit:attention-sequence[7,9] enter:chunk-text[9,30] enter:data[9,25] exit:data[9,25] enter:code-text[25,29] enter:code-text-sequence[25,26] exit:code-text-sequence[25,26] enter:code-text-data[26,28] exit:code-text-data[26,28] enter:code-text-sequence[28,29] exit:code-text-sequence[28,29] exit:code-text[25,29] enter:data[29,30] exit:data[29,30] exit:chunk-text[9,30] enter:attention-sequence[30,32] exit:attention-sequence[30,32] exit:strong[7,32] enter:data[32,42] exit:data[32,42] exit:chunk-text[0,42] exit:paragraph[0,43] enter:line-ending-blank[43,44] exit:line-ending-blank[43,44] enter:paragraph[44,84] enter:chunk-text[44,83] enter:data[44,51] exit:data[44,51] enter:emphasis[51,73] enter:attention-sequence[51,52] exit:attention-sequence[51,52] enter:chunk-text[52,72] enter:data[52,68] exit:data[52,68] enter:code-text[68,71] enter:code-text-sequence[68,69] exit:code-text-sequence[68,69] enter:code-text-data[69,70] exit:code-text-data[69,70] enter:code-text-sequence[70,71] exit:code-text-sequence[70,71] exit:code-text[68,71] enter:data[71,72] exit:data[71,72] exit:chunk-text[52,72] enter:attention-sequence[72,73] exit:attention-sequence[72,73] exit:emphasis[51,73] enter:data[73,83] exit:data[73,83] exit:chunk-text[44,83] exit:paragraph[44,84] enter:line-ending-blank[84,85] exit:line-ending-blank[84,85] enter:paragraph[85,125] enter:chunk-text[85,124] enter:data[85,92] exit:data[85,92] enter:emphasis[92,114] enter:attention-sequence[92,93] exit:attention-sequence[92,93] enter:chunk-text[93,113] enter:data[93,109] exit:data[93,109] enter:code-text[109,112] enter:code-text-sequence[109,110] exit:code-text-sequence[109,110] enter:code-text-data[110,111] exit:code-text-data[110,111] enter:code-text-sequence[111,112] exit:code-text-sequence[111,112] exit:code-text[109,112] enter:data[112,113] exit:data[112,113] exit:chunk-text[93,113] enter:attention-sequence[113,114] exit:attention-sequence[113,114] exit:emphasis[92,114] enter:data[114,124] exit:data[114,124] exit:chunk-text[85,124] exit:paragraph[85,125] enter:line-ending-blank[125,126] exit:line-ending-blank[125,126] enter:paragraph[126,169] enter:chunk-text[126,168] enter:data[126,133] exit:data[126,133] enter:strong[133,158] enter:attention-sequence[133,135] exit:attention-sequence[133,135] enter:chunk-text[135,156] enter:data[135,151] exit:data[135,151] enter:code-text[151,155] enter:code-text-sequence[151,152] exit:code-text-sequence[151,152] enter:code-text-data[152,154] exit:code-text-data[152,154] enter:code-text-sequence[154,155] exit:code-text-sequence[154,155] exit:code-text[151,155] enter:data[155,156] exit:data[155,156] exit:chunk-text[135,156] enter:attention-sequence[156,158] exit:attention-sequence[156,158] exit:strong[133,158] enter:data[158,168] exit:data[158,168] exit:chunk-text[126,168] exit:paragraph[126,169] end=169
```

## parses: tree

```
Root[0,169]
  children[0]: Paragraph[0,43]
    children[0]: Text[0,7] value="1: The "
    children[1]: Strong[7,32]
      children[0]: Text[9,25] value="exponentiation ("
      children[1]: InlineCode[25,29] value="**"
      children[2]: Text[29,30] value=")"
    children[2]: Text[32,42] value=" operator."
  children[1]: Paragraph[44,84]
    children[0]: Text[44,51] value="2: The "
    children[1]: Emphasis[51,73]
      children[0]: Text[52,68] value="exponentiation ("
      children[1]: InlineCode[68,71] value="*"
      children[2]: Text[71,72] value=")"
    children[2]: Text[73,83] value=" operator."
  children[2]: Paragraph[85,125]
    children[0]: Text[85,92] value="3: The "
    children[1]: Emphasis[92,114] underscore
      children[0]: Text[93,109] value="exponentiation ("
      children[1]: InlineCode[109,112] value="_"
      children[2]: Text[112,113] value=")"
    children[2]: Text[114,124] value=" operator."
  children[3]: Paragraph[126,169]
    children[0]: Text[126,133] value="4: The "
    children[1]: Strong[133,158] underscore
      children[0]: Text[135,151] value="exponentiation ("
      children[1]: InlineCode[151,155] value="__"
      children[2]: Text[155,156] value=")"
    children[2]: Text[158,168] value=" operator."
```

## prints {"mode":"beautify"}: code

```
1: The **exponentiation (`**`)** operator.

2: The *exponentiation (`*`)* operator.

3: The _exponentiation (`_`)_ operator.

4: The __exponentiation (`__`)__ operator.
```

## prints {"mode":"copy"}: code

```
1: The **exponentiation (`**`)** operator.

2: The *exponentiation (`*`)* operator.

3: The _exponentiation (`_`)_ operator.

4: The __exponentiation (`__`)__ operator.

```
