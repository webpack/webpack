## tokenizes: tokens

```
enter:list-ordered[0,64] enter:list-item[0,16] enter:list-item-prefix[0,10] enter:list-item-value[0,9] exit:list-item-value[0,9] enter:list-item-marker[9,10] exit:list-item-marker[9,10] exit:list-item-prefix[0,10] enter:chunk-text[11,15] enter:data[11,15] exit:data[11,15] exit:chunk-text[11,15] exit:list-item[0,16] enter:list-item[16,32] enter:list-item-prefix[16,26] enter:list-item-value[16,25] exit:list-item-value[16,25] enter:list-item-marker[25,26] exit:list-item-marker[25,26] exit:list-item-prefix[16,26] enter:chunk-text[27,31] enter:data[27,31] exit:data[27,31] exit:chunk-text[27,31] exit:list-item[16,32] enter:list-item[32,48] enter:list-item-prefix[32,42] enter:list-item-value[32,41] exit:list-item-value[32,41] enter:list-item-marker[41,42] exit:list-item-marker[41,42] exit:list-item-prefix[32,42] enter:chunk-text[43,47] enter:data[43,47] exit:data[43,47] exit:chunk-text[43,47] exit:list-item[32,48] enter:list-item[48,64] enter:list-item-prefix[48,58] enter:list-item-value[48,57] exit:list-item-value[48,57] enter:list-item-marker[57,58] exit:list-item-marker[57,58] exit:list-item-prefix[48,58] enter:chunk-text[59,63] enter:data[59,63] exit:data[59,63] exit:chunk-text[59,63] exit:list-item[48,64] exit:list-ordered[0,64] enter:line-ending-blank[64,65] exit:line-ending-blank[64,65] enter:thematic-break[65,69] exit:thematic-break[65,69] enter:line-ending-blank[69,70] exit:line-ending-blank[69,70] enter:list-ordered[70,110] enter:list-item[70,86] enter:list-item-prefix[70,80] enter:list-item-value[70,79] exit:list-item-value[70,79] enter:list-item-marker[79,80] exit:list-item-marker[79,80] exit:list-item-prefix[70,80] enter:chunk-text[81,85] enter:data[81,85] exit:data[81,85] exit:chunk-text[81,85] exit:list-item[70,86] enter:list-item[86,94] enter:list-item-prefix[86,88] enter:list-item-value[86,87] exit:list-item-value[86,87] enter:list-item-marker[87,88] exit:list-item-marker[87,88] exit:list-item-prefix[86,88] enter:chunk-text[89,93] enter:data[89,93] exit:data[89,93] exit:chunk-text[89,93] exit:list-item[86,94] enter:list-item[94,102] enter:list-item-prefix[94,96] enter:list-item-value[94,95] exit:list-item-value[94,95] enter:list-item-marker[95,96] exit:list-item-marker[95,96] exit:list-item-prefix[94,96] enter:chunk-text[97,101] enter:data[97,101] exit:data[97,101] exit:chunk-text[97,101] exit:list-item[94,102] enter:list-item[102,110] enter:list-item-prefix[102,104] enter:list-item-value[102,103] exit:list-item-value[102,103] enter:list-item-marker[103,104] exit:list-item-marker[103,104] exit:list-item-prefix[102,104] enter:chunk-text[105,109] enter:data[105,109] exit:data[105,109] exit:chunk-text[105,109] exit:list-item[102,110] exit:list-ordered[70,110] enter:line-ending-blank[110,111] exit:line-ending-blank[110,111] enter:thematic-break[111,115] exit:thematic-break[111,115] enter:line-ending-blank[115,116] exit:line-ending-blank[115,116] enter:list-ordered[116,156] enter:list-item[116,132] enter:list-item-prefix[116,126] enter:list-item-value[116,125] exit:list-item-value[116,125] enter:list-item-marker[125,126] exit:list-item-marker[125,126] exit:list-item-prefix[116,126] enter:chunk-text[127,131] enter:data[127,131] exit:data[127,131] exit:chunk-text[127,131] exit:list-item[116,132] enter:list-item[132,140] enter:list-item-prefix[132,134] enter:list-item-value[132,133] exit:list-item-value[132,133] enter:list-item-marker[133,134] exit:list-item-marker[133,134] exit:list-item-prefix[132,134] enter:chunk-text[135,139] enter:data[135,139] exit:data[135,139] exit:chunk-text[135,139] exit:list-item[132,140] enter:list-item[140,148] enter:list-item-prefix[140,142] enter:list-item-value[140,141] exit:list-item-value[140,141] enter:list-item-marker[141,142] exit:list-item-marker[141,142] exit:list-item-prefix[140,142] enter:chunk-text[143,147] enter:data[143,147] exit:data[143,147] exit:chunk-text[143,147] exit:list-item[140,148] enter:list-item[148,156] enter:list-item-prefix[148,150] enter:list-item-value[148,149] exit:list-item-value[148,149] enter:list-item-marker[149,150] exit:list-item-marker[149,150] exit:list-item-prefix[148,150] enter:chunk-text[151,155] enter:data[151,155] exit:data[151,155] exit:chunk-text[151,155] exit:list-item[148,156] exit:list-ordered[116,156] end=156
```

## parses: tree

```
Root[0,156]
  children[0]: List[0,64] value=999999998 ordered
    children[0]: ListItem[0,16]
      children: Paragraph[11,16]
        children: Text[11,15] value="text"
    children[1]: ListItem[16,32]
      children: Paragraph[27,32]
        children: Text[27,31] value="text"
    children[2]: ListItem[32,48]
      children: Paragraph[43,48]
        children: Text[43,47] value="text"
    children[3]: ListItem[48,64]
      children: Paragraph[59,64]
        children: Text[59,63] value="text"
  children[1]: ThematicBreak[65,69]
  children[2]: List[70,110] value=999999998 ordered
    children[0]: ListItem[70,86]
      children: Paragraph[81,86]
        children: Text[81,85] value="text"
    children[1]: ListItem[86,94]
      children: Paragraph[89,94]
        children: Text[89,93] value="text"
    children[2]: ListItem[94,102]
      children: Paragraph[97,102]
        children: Text[97,101] value="text"
    children[3]: ListItem[102,110]
      children: Paragraph[105,110]
        children: Text[105,109] value="text"
  children[3]: ThematicBreak[111,115]
  children[4]: List[116,156] value=999999998 ordered
    children[0]: ListItem[116,132]
      children: Paragraph[127,132]
        children: Text[127,131] value="text"
    children[1]: ListItem[132,140]
      children: Paragraph[135,140]
        children: Text[135,139] value="text"
    children[2]: ListItem[140,148]
      children: Paragraph[143,148]
        children: Text[143,147] value="text"
    children[3]: ListItem[148,156]
      children: Paragraph[151,156]
        children: Text[151,155] value="text"
```

## prints {"mode":"beautify"}: code

```
999999998. text
999999999. text
999999999. text
999999999. text

***

999999998. text
999999999. text
999999999. text
999999999. text

***

999999998. text
999999999. text
999999999. text
999999999. text
```

## prints {"mode":"copy"}: code

```
999999998. text
999999998. text
999999998. text
999999998. text

---

999999998. text
1. text
1. text
1. text

---

999999998. text
1. text
2. text
3. text

```
