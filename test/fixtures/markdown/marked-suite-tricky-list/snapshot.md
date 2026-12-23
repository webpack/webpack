## tokenizes: tokens

```
enter:paragraph[0,18] enter:chunk-text[0,17] enter:strong[0,9] enter:attention-sequence[0,2] exit:attention-sequence[0,2] enter:chunk-text[2,7] enter:data[2,7] exit:data[2,7] exit:chunk-text[2,7] enter:attention-sequence[7,9] exit:attention-sequence[7,9] exit:strong[0,9] enter:data[9,10] exit:data[9,10] enter:emphasis[10,17] enter:attention-sequence[10,11] exit:attention-sequence[10,11] enter:chunk-text[11,16] enter:data[11,16] exit:data[11,16] exit:chunk-text[11,16] enter:attention-sequence[16,17] exit:attention-sequence[16,17] exit:emphasis[10,17] exit:chunk-text[0,17] exit:paragraph[0,18] enter:line-ending-blank[18,19] exit:line-ending-blank[18,19] enter:list-unordered[19,33] enter:list-item[19,33] enter:list-item-prefix[19,20] enter:list-item-marker[19,20] exit:list-item-marker[19,20] exit:list-item-prefix[19,20] enter:chunk-text[21,32] enter:data[21,32] exit:data[21,32] exit:chunk-text[21,32] exit:list-item[19,33] exit:list-unordered[19,33] enter:line-ending-blank[33,34] exit:line-ending-blank[33,34] enter:paragraph[34,52] enter:chunk-text[34,51] enter:strong[34,43] enter:attention-sequence[34,36] exit:attention-sequence[34,36] enter:chunk-text[36,41] enter:data[36,41] exit:data[36,41] exit:chunk-text[36,41] enter:attention-sequence[41,43] exit:attention-sequence[41,43] exit:strong[34,43] enter:data[43,44] exit:data[43,44] enter:emphasis[44,51] enter:attention-sequence[44,45] exit:attention-sequence[44,45] enter:chunk-text[45,50] enter:data[45,50] exit:data[45,50] exit:chunk-text[45,50] enter:attention-sequence[50,51] exit:attention-sequence[50,51] exit:emphasis[44,51] exit:chunk-text[34,51] exit:paragraph[34,52] enter:line-ending-blank[52,53] exit:line-ending-blank[52,53] enter:list-unordered[53,67] enter:list-item[53,67] enter:list-item-prefix[53,54] enter:list-item-marker[53,54] exit:list-item-marker[53,54] exit:list-item-prefix[53,54] enter:chunk-text[55,66] enter:data[55,66] exit:data[55,66] exit:chunk-text[55,66] exit:list-item[53,67] exit:list-unordered[53,67] enter:line-ending-blank[67,68] exit:line-ending-blank[67,68] enter:paragraph[68,86] enter:chunk-text[68,85] enter:strong[68,77] enter:attention-sequence[68,70] exit:attention-sequence[68,70] enter:chunk-text[70,75] enter:data[70,75] exit:data[70,75] exit:chunk-text[70,75] enter:attention-sequence[75,77] exit:attention-sequence[75,77] exit:strong[68,77] enter:data[77,78] exit:data[77,78] enter:emphasis[78,85] enter:attention-sequence[78,79] exit:attention-sequence[78,79] enter:chunk-text[79,84] enter:data[79,84] exit:data[79,84] exit:chunk-text[79,84] enter:attention-sequence[84,85] exit:attention-sequence[84,85] exit:emphasis[78,85] exit:chunk-text[68,85] exit:paragraph[68,86] enter:line-ending-blank[86,87] exit:line-ending-blank[86,87] enter:list-unordered[87,101] enter:list-item[87,101] enter:list-item-prefix[87,88] enter:list-item-marker[87,88] exit:list-item-marker[87,88] exit:list-item-prefix[87,88] enter:chunk-text[89,100] enter:data[89,100] exit:data[89,100] exit:chunk-text[89,100] exit:list-item[87,101] exit:list-unordered[87,101] enter:line-ending-blank[101,102] exit:line-ending-blank[101,102] enter:paragraph[102,120] enter:chunk-text[102,119] enter:strong[102,111] enter:attention-sequence[102,104] exit:attention-sequence[102,104] enter:chunk-text[104,109] enter:data[104,109] exit:data[104,109] exit:chunk-text[104,109] enter:attention-sequence[109,111] exit:attention-sequence[109,111] exit:strong[102,111] enter:data[111,112] exit:data[111,112] enter:emphasis[112,119] enter:attention-sequence[112,113] exit:attention-sequence[112,113] enter:chunk-text[113,118] enter:data[113,118] exit:data[113,118] exit:chunk-text[113,118] enter:attention-sequence[118,119] exit:attention-sequence[118,119] exit:emphasis[112,119] exit:chunk-text[102,119] exit:paragraph[102,120] enter:line-ending-blank[120,121] exit:line-ending-blank[120,121] enter:list-unordered[121,135] enter:list-item[121,135] enter:list-item-prefix[121,122] enter:list-item-marker[121,122] exit:list-item-marker[121,122] exit:list-item-prefix[121,122] enter:chunk-text[123,134] enter:data[123,134] exit:data[123,134] exit:chunk-text[123,134] exit:list-item[121,135] exit:list-unordered[121,135] end=135
```

## parses: tree

```
Root[0,135]
  children[0]: Paragraph[0,18]
    children[0]: Strong[0,9]
      children: Text[2,7] value="hello"
    children[1]: Text[9,10] value=" "
    children[2]: Emphasis[10,17] underscore
      children: Text[11,16] value="world"
  children[1]: List[19,33]
    children: ListItem[19,33]
      children: Paragraph[21,33]
        children: Text[21,32] value="hello world"
  children[2]: Paragraph[34,52]
    children[0]: Strong[34,43]
      children: Text[36,41] value="hello"
    children[1]: Text[43,44] value=" "
    children[2]: Emphasis[44,51] underscore
      children: Text[45,50] value="world"
  children[3]: List[53,67]
    children: ListItem[53,67]
      children: Paragraph[55,67]
        children: Text[55,66] value="hello world"
  children[4]: Paragraph[68,86]
    children[0]: Strong[68,77]
      children: Text[70,75] value="hello"
    children[1]: Text[77,78] value=" "
    children[2]: Emphasis[78,85] underscore
      children: Text[79,84] value="world"
  children[5]: List[87,101]
    children: ListItem[87,101]
      children: Paragraph[89,101]
        children: Text[89,100] value="Hello world"
  children[6]: Paragraph[102,120]
    children[0]: Strong[102,111]
      children: Text[104,109] value="hello"
    children[1]: Text[111,112] value=" "
    children[2]: Emphasis[112,119] underscore
      children: Text[113,118] value="world"
  children[7]: List[121,135]
    children: ListItem[121,135]
      children: Paragraph[123,135]
        children: Text[123,134] value="hello world"
```

## prints {"mode":"beautify"}: code

```
**hello** _world_

* hello world

**hello** _world_

* hello world

**hello** _world_

* Hello world

**hello** _world_

* hello world
```

## prints {"mode":"copy"}: code

```
**hello** _world_

* hello world

**hello** _world_

* hello world

**hello** _world_

* Hello world

**hello** _world_

* hello world

```
