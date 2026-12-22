## tokenizes: tokens

```
enter:paragraph[0,19] enter:chunk-text[0,18] enter:data[0,18] exit:data[0,18] exit:chunk-text[0,18] exit:paragraph[0,19] enter:line-ending-blank[19,20] exit:line-ending-blank[19,20] enter:list-unordered[20,157] enter:list-item[20,43] enter:list-item-prefix[20,21] enter:list-item-marker[20,21] exit:list-item-marker[20,21] exit:list-item-prefix[20,21] enter:chunk-text[22,42] enter:data[22,28] exit:data[22,28] enter:strong[28,39] enter:attention-sequence[28,30] exit:attention-sequence[28,30] enter:chunk-text[30,37] enter:code-text[30,35] enter:code-text-sequence[30,31] exit:code-text-sequence[30,31] enter:code-text-data[31,34] exit:code-text-data[31,34] enter:code-text-sequence[34,35] exit:code-text-sequence[34,35] exit:code-text[30,35] enter:data[35,37] exit:data[35,37] exit:chunk-text[30,37] enter:attention-sequence[37,39] exit:attention-sequence[37,39] exit:strong[28,39] enter:data[39,42] exit:data[39,42] exit:chunk-text[22,42] exit:list-item[20,43] enter:list-item[43,67] enter:list-item-prefix[43,44] enter:list-item-marker[43,44] exit:list-item-marker[43,44] exit:list-item-prefix[43,44] enter:chunk-text[45,66] enter:data[45,52] exit:data[45,52] enter:strong[52,63] enter:attention-sequence[52,54] exit:attention-sequence[52,54] enter:chunk-text[54,61] enter:code-text[54,59] enter:code-text-sequence[54,55] exit:code-text-sequence[54,55] enter:code-text-data[55,58] exit:code-text-data[55,58] enter:code-text-sequence[58,59] exit:code-text-sequence[58,59] exit:code-text[54,59] enter:data[59,61] exit:data[59,61] exit:chunk-text[54,61] enter:attention-sequence[61,63] exit:attention-sequence[61,63] exit:strong[52,63] enter:data[63,66] exit:data[63,66] exit:chunk-text[45,66] exit:list-item[43,67] enter:list-item[67,91] enter:list-item-prefix[67,68] enter:list-item-marker[67,68] exit:list-item-marker[67,68] exit:list-item-prefix[67,68] enter:chunk-text[69,90] enter:data[69,75] exit:data[69,75] enter:strong[75,86] enter:attention-sequence[75,77] exit:attention-sequence[75,77] enter:chunk-text[77,84] enter:code-text[77,82] enter:code-text-sequence[77,78] exit:code-text-sequence[77,78] enter:code-text-data[78,81] exit:code-text-data[78,81] enter:code-text-sequence[81,82] exit:code-text-sequence[81,82] exit:code-text[77,82] enter:data[82,84] exit:data[82,84] exit:chunk-text[77,84] enter:attention-sequence[84,86] exit:attention-sequence[84,86] exit:strong[75,86] enter:data[86,90] exit:data[86,90] exit:chunk-text[69,90] exit:list-item[67,91] enter:line-ending-blank[91,92] exit:line-ending-blank[91,92] enter:list-item[92,113] enter:list-item-prefix[92,93] enter:list-item-marker[92,93] exit:list-item-marker[92,93] exit:list-item-prefix[92,93] enter:chunk-text[94,112] enter:data[94,100] exit:data[94,100] enter:strong[100,109] enter:attention-sequence[100,102] exit:attention-sequence[100,102] enter:chunk-text[102,107] enter:data[102,107] exit:data[102,107] exit:chunk-text[102,107] enter:attention-sequence[107,109] exit:attention-sequence[107,109] exit:strong[100,109] enter:data[109,112] exit:data[109,112] exit:chunk-text[94,112] exit:list-item[92,113] enter:list-item[113,135] enter:list-item-prefix[113,114] enter:list-item-marker[113,114] exit:list-item-marker[113,114] exit:list-item-prefix[113,114] enter:chunk-text[115,134] enter:data[115,122] exit:data[115,122] enter:strong[122,131] enter:attention-sequence[122,124] exit:attention-sequence[122,124] enter:chunk-text[124,129] enter:data[124,129] exit:data[124,129] exit:chunk-text[124,129] enter:attention-sequence[129,131] exit:attention-sequence[129,131] exit:strong[122,131] enter:data[131,134] exit:data[131,134] exit:chunk-text[115,134] exit:list-item[113,135] enter:list-item[135,157] enter:list-item-prefix[135,136] enter:list-item-marker[135,136] exit:list-item-marker[135,136] exit:list-item-prefix[135,136] enter:chunk-text[137,156] enter:data[137,143] exit:data[137,143] enter:strong[143,152] enter:attention-sequence[143,145] exit:attention-sequence[143,145] enter:chunk-text[145,150] enter:data[145,150] exit:data[145,150] exit:chunk-text[145,150] enter:attention-sequence[150,152] exit:attention-sequence[150,152] exit:strong[143,152] enter:data[152,156] exit:data[152,156] exit:chunk-text[137,156] exit:list-item[135,157] exit:list-unordered[20,157] enter:line-ending-blank[157,158] exit:line-ending-blank[157,158] enter:paragraph[158,185] enter:chunk-text[158,184] enter:strong[158,177] enter:attention-sequence[158,160] exit:attention-sequence[158,160] enter:chunk-text[160,175] enter:data[160,175] exit:data[160,175] exit:chunk-text[160,175] enter:attention-sequence[175,177] exit:attention-sequence[175,177] exit:strong[158,177] enter:data[177,184] exit:data[177,184] exit:chunk-text[158,184] exit:paragraph[158,185] end=185
```

## parses: tree

```
Root[0,185]
  children[0]: Paragraph[0,19]
    children: Text[0,18] value="Ideographic comma:"
  children[1]: List[20,157] spread
    children[0]: ListItem[20,43]
      children: Paragraph[22,43]
        children[0]: Text[22,28] value="×: あれ、"
        children[1]: Strong[28,39]
          children[0]: InlineCode[30,35] value="foo"
          children[1]: Text[35,37] value="これ"
        children[2]: Text[39,42] value="、それ"
    children[1]: ListItem[43,67]
      children: Paragraph[45,67]
        children[0]: Text[45,52] value="○: あれ、 "
        children[1]: Strong[52,63]
          children[0]: InlineCode[54,59] value="foo"
          children[1]: Text[59,61] value="これ"
        children[2]: Text[63,66] value="、それ"
    children[2]: ListItem[67,91]
      children: Paragraph[69,91]
        children[0]: Text[69,75] value="×: あれ、"
        children[1]: Strong[75,86]
          children[0]: InlineCode[77,82] value="foo"
          children[1]: Text[82,84] value="これ"
        children[2]: Text[86,90] value=" 、それ"
    children[3]: ListItem[92,113]
      children: Paragraph[94,113]
        children[0]: Text[94,100] value="○: あれ、"
        children[1]: Strong[100,109]
          children: Text[102,107] value="fooこれ"
        children[2]: Text[109,112] value="、それ"
    children[4]: ListItem[113,135]
      children: Paragraph[115,135]
        children[0]: Text[115,122] value="○: あれ、 "
        children[1]: Strong[122,131]
          children: Text[124,129] value="fooこれ"
        children[2]: Text[131,134] value="、それ"
    children[5]: ListItem[135,157]
      children: Paragraph[137,157]
        children[0]: Text[137,143] value="○: あれ、"
        children[1]: Strong[143,152]
          children: Text[145,150] value="fooこれ"
        children[2]: Text[152,156] value=" 、それ"
  children[2]: Paragraph[158,185]
    children[0]: Strong[158,177] underscore
      children: Text[160,175] value="Fullwidth colon"
    children[1]: Text[177,184] value="：\\uFF1A"
```

## prints {"mode":"beautify"}: code

```
Ideographic comma:

* ×: あれ、**`foo`これ**、それ

* ○: あれ、 **`foo`これ**、それ

* ×: あれ、**`foo`これ** 、それ

* ○: あれ、**fooこれ**、それ

* ○: あれ、 **fooこれ**、それ

* ○: あれ、**fooこれ** 、それ

__Fullwidth colon__：\uFF1A
```

## prints {"mode":"copy"}: code

```
Ideographic comma:

* ×: あれ、**`foo`これ**、それ
* ○: あれ、 **`foo`これ**、それ
* ×: あれ、**`foo`これ** 、それ

* ○: あれ、**fooこれ**、それ
* ○: あれ、 **fooこれ**、それ
* ○: あれ、**fooこれ** 、それ

__Fullwidth colon__：\uFF1A

```
