## tokenizes: tokens

```
enter:list-ordered[0,112] enter:list-item[0,55] enter:list-item-prefix[1,3] enter:list-item-value[1,2] exit:list-item-value[1,2] enter:list-item-marker[2,3] exit:list-item-marker[2,3] exit:list-item-prefix[1,3] enter:chunk-text[4,12] enter:data[4,12] exit:data[4,12] exit:chunk-text[4,12] enter:list-unordered[17,55] enter:list-item[17,27] enter:list-item-prefix[17,18] enter:list-item-marker[17,18] exit:list-item-marker[17,18] exit:list-item-prefix[17,18] enter:chunk-text[19,26] enter:data[19,26] exit:data[19,26] exit:chunk-text[19,26] exit:list-item[17,27] enter:list-item[31,41] enter:list-item-prefix[31,32] enter:list-item-marker[31,32] exit:list-item-marker[31,32] exit:list-item-prefix[31,32] enter:chunk-text[33,40] enter:data[33,40] exit:data[33,40] exit:chunk-text[33,40] exit:list-item[31,41] enter:list-item[45,55] enter:list-item-prefix[45,46] enter:list-item-marker[45,46] exit:list-item-marker[45,46] exit:list-item-prefix[45,46] enter:chunk-text[47,54] enter:data[47,54] exit:data[47,54] exit:chunk-text[47,54] exit:list-item[45,55] exit:list-unordered[17,55] exit:list-item[0,55] enter:list-item[55,112] enter:list-item-prefix[56,58] enter:list-item-value[56,57] exit:list-item-value[56,57] enter:list-item-marker[57,58] exit:list-item-marker[57,58] exit:list-item-prefix[56,58] enter:chunk-text[59,67] enter:data[59,67] exit:data[59,67] exit:chunk-text[59,67] enter:list-unordered[72,112] enter:list-item[72,82] enter:list-item-prefix[72,73] enter:list-item-marker[72,73] exit:list-item-marker[72,73] exit:list-item-prefix[72,73] enter:chunk-text[74,81] enter:data[74,81] exit:data[74,81] exit:chunk-text[74,81] exit:list-item[72,82] enter:list-item[86,97] enter:list-item-prefix[86,87] enter:list-item-marker[86,87] exit:list-item-marker[86,87] exit:list-item-prefix[86,87] enter:chunk-text[88,96] enter:data[88,96] exit:data[88,96] exit:chunk-text[88,96] exit:list-item[86,97] enter:list-item[101,112] enter:list-item-prefix[101,102] enter:list-item-marker[101,102] exit:list-item-marker[101,102] exit:list-item-prefix[101,102] enter:chunk-text[103,111] enter:data[103,111] exit:data[103,111] exit:chunk-text[103,111] exit:list-item[101,112] exit:list-unordered[72,112] exit:list-item[55,112] exit:list-ordered[0,112] end=112
```

## parses: tree

```
Root[0,112]
  children: List[0,112] value=1 ordered
    children[0]: ListItem[0,55]
      children[0]: Paragraph[4,13]
        children: Text[4,12] value="[x] xxx:"
      children[1]: List[17,55]
        children[0]: ListItem[17,27]
          children: Paragraph[19,27]
            children: Text[19,26] value="[x] foo"
        children[1]: ListItem[31,41]
          children: Paragraph[33,41]
            children: Text[33,40] value="[x] bar"
        children[2]: ListItem[45,55]
          children: Paragraph[47,55]
            children: Text[47,54] value="[ ] baz"
    children[1]: ListItem[55,112]
      children[0]: Paragraph[59,68]
        children: Text[59,67] value="[ ] yyy:"
      children[1]: List[72,112]
        children[0]: ListItem[72,82]
          children: Paragraph[74,82]
            children: Text[74,81] value="[ ] qux"
        children[1]: ListItem[86,97]
          children: Paragraph[88,97]
            children: Text[88,96] value="[x] quux"
        children[2]: ListItem[101,112]
          children: Paragraph[103,112]
            children: Text[103,111] value="[ ] quuz"
```

## prints {"mode":"beautify"}: code

```
1. [x] xxx:
   * [x] foo
   * [x] bar
   * [ ] baz
2. [ ] yyy:
   * [ ] qux
   * [x] quux
   * [ ] quuz
```

## prints {"mode":"copy"}: code

```
 1. [x] xxx:
    * [x] foo
    * [x] bar
    * [ ] baz
 2. [ ] yyy:
    * [ ] qux
    * [x] quux
    * [ ] quuz

```
