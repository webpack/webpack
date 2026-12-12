## tokenizes: tokens

```
enter:list-unordered[0,153] enter:list-item[0,25] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,24] enter:data[2,24] exit:data[2,24] exit:chunk-text[2,24] exit:list-item[0,25] enter:list-item[25,153] enter:list-item-prefix[25,26] enter:list-item-marker[25,26] exit:list-item-marker[25,26] exit:list-item-prefix[25,26] enter:chunk-text[27,48] enter:data[27,48] exit:data[27,48] exit:chunk-text[27,48] enter:list-unordered[51,153] enter:list-item[51,72] enter:list-item-prefix[51,52] enter:list-item-marker[51,52] exit:list-item-marker[51,52] exit:list-item-prefix[51,52] enter:chunk-text[53,71] enter:data[53,71] exit:data[53,71] exit:chunk-text[53,71] exit:list-item[51,72] enter:list-item[74,153] enter:list-item-prefix[74,75] enter:list-item-marker[74,75] exit:list-item-marker[74,75] exit:list-item-prefix[74,75] enter:chunk-text[76,94] enter:data[76,94] exit:data[76,94] exit:chunk-text[76,94] enter:list-unordered[99,153] enter:list-item[99,124] enter:list-item-prefix[99,100] enter:list-item-marker[99,100] exit:list-item-marker[99,100] exit:list-item-prefix[99,100] enter:chunk-text[101,123] enter:data[101,123] exit:data[101,123] exit:chunk-text[101,123] exit:list-item[99,124] enter:list-item[128,153] enter:list-item-prefix[128,129] enter:list-item-marker[128,129] exit:list-item-marker[128,129] exit:list-item-prefix[128,129] enter:chunk-text[130,152] enter:data[130,152] exit:data[130,152] exit:chunk-text[130,152] exit:list-item[128,153] exit:list-unordered[99,153] exit:list-item[74,153] exit:list-unordered[51,153] exit:list-item[25,153] exit:list-unordered[0,153] end=153
```

## parses: tree

```
Root[0,153]
  children: List[0,153]
    children[0]: ListItem[0,25]
      children: Paragraph[2,25]
        children: Text[2,23] value="Top level list item 1"
    children[1]: ListItem[25,153]
      children[0]: Paragraph[27,49]
        children: Text[27,48] value="Top level list item 2"
      children[1]: List[51,153]
        children[0]: ListItem[51,72]
          children: Paragraph[53,72]
            children: Text[53,71] value="Nested List item 1"
        children[1]: ListItem[74,153]
          children[0]: Paragraph[76,95]
            children: Text[76,94] value="Nested List item 2"
          children[1]: List[99,153]
            children[0]: ListItem[99,124]
              children: Paragraph[101,124]
                children: Text[101,123] value="Sub-Nested List item 1"
            children[1]: ListItem[128,153]
              children: Paragraph[130,153]
                children: Text[130,152] value="Sub-Nested List item 2"
```

## prints {"mode":"beautify"}: code

```
- Top level list item 1
- Top level list item 2
  - Nested List item 1
  - Nested List item 2
    - Sub-Nested List item 1
    - Sub-Nested List item 2
```

## prints {"mode":"copy"}: code

```
- Top level list item 1 
- Top level list item 2
  - Nested List item 1
  - Nested List item 2
    - Sub-Nested List item 1
    - Sub-Nested List item 2

```
