## tokenizes: tokens

```
enter:list-unordered[0,73] enter:list-item[0,6] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] exit:list-item[0,6] enter:list-item[6,13] enter:list-item-prefix[7,8] enter:list-item-marker[7,8] exit:list-item-marker[7,8] exit:list-item-prefix[7,8] enter:chunk-text[9,12] enter:data[9,12] exit:data[9,12] exit:chunk-text[9,12] exit:list-item[6,13] enter:list-item[13,73] enter:list-item-prefix[15,16] enter:list-item-marker[15,16] exit:list-item-marker[15,16] exit:list-item-prefix[15,16] enter:chunk-text[17,22] enter:data[17,22] exit:data[17,22] exit:chunk-text[17,22] enter:list-unordered[27,73] enter:list-item[27,34] enter:list-item-prefix[27,28] enter:list-item-marker[27,28] exit:list-item-marker[27,28] exit:list-item-prefix[27,28] enter:chunk-text[29,33] enter:data[29,33] exit:data[29,33] exit:chunk-text[29,33] exit:list-item[27,34] enter:list-item[38,46] enter:list-item-prefix[39,40] enter:list-item-marker[39,40] exit:list-item-marker[39,40] exit:list-item-prefix[39,40] enter:chunk-text[41,45] enter:data[41,45] exit:data[41,45] exit:chunk-text[41,45] exit:list-item[38,46] enter:list-item[50,58] enter:list-item-prefix[52,53] enter:list-item-marker[52,53] exit:list-item-marker[52,53] exit:list-item-prefix[52,53] enter:chunk-text[54,57] enter:data[54,57] exit:data[54,57] exit:chunk-text[54,57] exit:list-item[50,58] enter:list-item[62,73] enter:list-item-prefix[65,66] enter:list-item-marker[65,66] exit:list-item-marker[65,66] exit:list-item-prefix[65,66] enter:chunk-text[67,72] enter:data[67,72] exit:data[67,72] exit:chunk-text[67,72] exit:list-item[62,73] exit:list-unordered[27,73] exit:list-item[13,73] exit:list-unordered[0,73] end=73
```

## parses: tree

```
Root[0,73]
  children: List[0,73]
    children[0]: ListItem[0,6]
      children: Paragraph[2,6]
        children: Text[2,5] value="one"
    children[1]: ListItem[6,13]
      children: Paragraph[9,13]
        children: Text[9,12] value="two"
    children[2]: ListItem[13,73]
      children[0]: Paragraph[17,23]
        children: Text[17,22] value="three"
      children[1]: List[27,73]
        children[0]: ListItem[27,34]
          children: Paragraph[29,34]
            children: Text[29,33] value="four"
        children[1]: ListItem[38,46]
          children: Paragraph[41,46]
            children: Text[41,45] value="five"
        children[2]: ListItem[50,58]
          children: Paragraph[54,58]
            children: Text[54,57] value="six"
        children[3]: ListItem[62,73]
          children: Paragraph[67,73]
            children: Text[67,72] value="seven"
```

## prints {"mode":"beautify"}: code

```
- one
- two
- three
  - four
  - five
  - six
  - seven
```

## prints {"mode":"copy"}: code

```
- one
 - two
  - three
    - four
     - five
      - six
       - seven

```
