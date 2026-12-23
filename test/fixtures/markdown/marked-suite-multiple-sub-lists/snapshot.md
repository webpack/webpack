## tokenizes: tokens

```
enter:list-ordered[0,266] enter:list-item[0,65] enter:list-item-prefix[0,2] enter:list-item-value[0,1] exit:list-item-value[0,1] enter:list-item-marker[1,2] exit:list-item-marker[1,2] exit:list-item-prefix[0,2] enter:chunk-text[3,16] enter:data[3,16] exit:data[3,16] exit:chunk-text[3,16] enter:list-ordered[20,65] enter:list-item[20,41] enter:list-item-prefix[21,23] enter:list-item-value[21,22] exit:list-item-value[21,22] enter:list-item-marker[22,23] exit:list-item-marker[22,23] exit:list-item-prefix[21,23] enter:chunk-text[24,40] enter:data[24,40] exit:data[24,40] exit:chunk-text[24,40] exit:list-item[20,41] enter:list-item[44,65] enter:list-item-prefix[45,47] enter:list-item-value[45,46] exit:list-item-value[45,46] enter:list-item-marker[46,47] exit:list-item-marker[46,47] exit:list-item-prefix[45,47] enter:chunk-text[48,64] enter:data[48,64] exit:data[48,64] exit:chunk-text[48,64] exit:list-item[44,65] exit:list-ordered[20,65] exit:list-item[0,65] enter:line-ending-blank[65,66] exit:line-ending-blank[65,66] enter:list-item[66,131] enter:list-item-prefix[66,68] enter:list-item-value[66,67] exit:list-item-value[66,67] enter:list-item-marker[67,68] exit:list-item-marker[67,68] exit:list-item-prefix[66,68] enter:chunk-text[69,82] enter:data[69,82] exit:data[69,82] exit:chunk-text[69,82] enter:list-ordered[86,131] enter:list-item[86,107] enter:list-item-prefix[87,89] enter:list-item-value[87,88] exit:list-item-value[87,88] enter:list-item-marker[88,89] exit:list-item-marker[88,89] exit:list-item-prefix[87,89] enter:chunk-text[90,106] enter:data[90,106] exit:data[90,106] exit:chunk-text[90,106] exit:list-item[86,107] enter:list-item[110,131] enter:list-item-prefix[111,113] enter:list-item-value[111,112] exit:list-item-value[111,112] enter:list-item-marker[112,113] exit:list-item-marker[112,113] exit:list-item-prefix[111,113] enter:chunk-text[114,130] enter:data[114,130] exit:data[114,130] exit:chunk-text[114,130] exit:list-item[110,131] exit:list-ordered[86,131] exit:list-item[66,131] enter:line-ending-blank[131,132] exit:line-ending-blank[131,132] enter:list-item[132,199] enter:list-item-prefix[132,134] enter:list-item-value[132,133] exit:list-item-value[132,133] enter:list-item-marker[133,134] exit:list-item-marker[133,134] exit:list-item-prefix[132,134] enter:chunk-text[135,150] enter:data[135,150] exit:data[135,150] exit:chunk-text[135,150] enter:list-ordered[154,199] enter:list-item[154,175] enter:list-item-prefix[155,157] enter:list-item-value[155,156] exit:list-item-value[155,156] enter:list-item-marker[156,157] exit:list-item-marker[156,157] exit:list-item-prefix[155,157] enter:chunk-text[158,174] enter:data[158,174] exit:data[158,174] exit:chunk-text[158,174] exit:list-item[154,175] enter:list-item[178,199] enter:list-item-prefix[179,181] enter:list-item-value[179,180] exit:list-item-value[179,180] enter:list-item-marker[180,181] exit:list-item-marker[180,181] exit:list-item-prefix[179,181] enter:chunk-text[182,198] enter:data[182,198] exit:data[182,198] exit:chunk-text[182,198] exit:list-item[178,199] exit:list-ordered[154,199] exit:list-item[132,199] enter:line-ending-blank[199,200] exit:line-ending-blank[199,200] enter:list-item[200,266] enter:list-item-prefix[200,202] enter:list-item-value[200,201] exit:list-item-value[200,201] enter:list-item-marker[201,202] exit:list-item-marker[201,202] exit:list-item-prefix[200,202] enter:chunk-text[203,217] enter:data[203,217] exit:data[203,217] exit:chunk-text[203,217] enter:list-ordered[221,266] enter:list-item[221,242] enter:list-item-prefix[222,224] enter:list-item-value[222,223] exit:list-item-value[222,223] enter:list-item-marker[223,224] exit:list-item-marker[223,224] exit:list-item-prefix[222,224] enter:chunk-text[225,241] enter:data[225,241] exit:data[225,241] exit:chunk-text[225,241] exit:list-item[221,242] enter:list-item[245,266] enter:list-item-prefix[246,248] enter:list-item-value[246,247] exit:list-item-value[246,247] enter:list-item-marker[247,248] exit:list-item-marker[247,248] exit:list-item-prefix[246,248] enter:chunk-text[249,265] enter:data[249,265] exit:data[249,265] exit:chunk-text[249,265] exit:list-item[245,266] exit:list-ordered[221,266] exit:list-item[200,266] exit:list-ordered[0,266] end=266
```

## parses: tree

```
Root[0,266]
  children: List[0,266] value=1 ordered spread
    children[0]: ListItem[0,65]
      children[0]: Paragraph[3,17]
        children: Text[3,16] value="list item one"
      children[1]: List[20,65] value=1 ordered
        children[0]: ListItem[20,41]
          children: Paragraph[24,41]
            children: Text[24,40] value="sublist item one"
        children[1]: ListItem[44,65]
          children: Paragraph[48,65]
            children: Text[48,64] value="sublist item two"
    children[1]: ListItem[66,131]
      children[0]: Paragraph[69,83]
        children: Text[69,82] value="list item two"
      children[1]: List[86,131] value=1 ordered
        children[0]: ListItem[86,107]
          children: Paragraph[90,107]
            children: Text[90,106] value="sublist item one"
        children[1]: ListItem[110,131]
          children: Paragraph[114,131]
            children: Text[114,130] value="sublist item two"
    children[2]: ListItem[132,199]
      children[0]: Paragraph[135,151]
        children: Text[135,150] value="list item three"
      children[1]: List[154,199] value=1 ordered
        children[0]: ListItem[154,175]
          children: Paragraph[158,175]
            children: Text[158,174] value="sublist item one"
        children[1]: ListItem[178,199]
          children: Paragraph[182,199]
            children: Text[182,198] value="sublist item two"
    children[3]: ListItem[200,266]
      children[0]: Paragraph[203,218]
        children: Text[203,217] value="list item four"
      children[1]: List[221,266] value=1 ordered
        children[0]: ListItem[221,242]
          children: Paragraph[225,242]
            children: Text[225,241] value="sublist item one"
        children[1]: ListItem[245,266]
          children: Paragraph[249,266]
            children: Text[249,265] value="sublist item two"
```

## prints {"mode":"beautify"}: code

```
1. list item one
   1. sublist item one
   2. sublist item two

2. list item two
   1. sublist item one
   2. sublist item two

3. list item three
   1. sublist item one
   2. sublist item two

4. list item four
   1. sublist item one
   2. sublist item two
```

## prints {"mode":"copy"}: code

```
1. list item one
    1. sublist item one
    2. sublist item two

2. list item two
    1. sublist item one
    2. sublist item two

3. list item three
    1. sublist item one
    2. sublist item two

4. list item four
    1. sublist item one
    2. sublist item two

```
