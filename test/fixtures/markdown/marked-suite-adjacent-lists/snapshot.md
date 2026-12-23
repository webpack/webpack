## tokenizes: tokens

```
enter:list-unordered[0,37] enter:list-item[0,17] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,16] enter:data[2,16] exit:data[2,16] exit:chunk-text[2,16] exit:list-item[0,17] enter:list-item[17,37] enter:list-item-prefix[17,18] enter:list-item-marker[17,18] exit:list-item-marker[17,18] exit:list-item-prefix[17,18] enter:chunk-text[19,36] enter:data[19,36] exit:data[19,36] exit:chunk-text[19,36] exit:list-item[17,37] exit:list-unordered[0,37] enter:line-ending-blank[37,38] exit:line-ending-blank[37,38] enter:list-ordered[38,77] enter:list-item[38,56] enter:list-item-prefix[38,40] enter:list-item-value[38,39] exit:list-item-value[38,39] enter:list-item-marker[39,40] exit:list-item-marker[39,40] exit:list-item-prefix[38,40] enter:chunk-text[41,55] enter:data[41,55] exit:data[41,55] exit:chunk-text[41,55] exit:list-item[38,56] enter:list-item[56,77] enter:list-item-prefix[56,58] enter:list-item-value[56,57] exit:list-item-value[56,57] enter:list-item-marker[57,58] exit:list-item-marker[57,58] exit:list-item-prefix[56,58] enter:chunk-text[59,76] enter:data[59,76] exit:data[59,76] exit:chunk-text[59,76] exit:list-item[56,77] exit:list-ordered[38,77] end=77
```

## parses: tree

```
Root[0,77]
  children[0]: List[0,37]
    children[0]: ListItem[0,17]
      children: Paragraph[2,17]
        children: Text[2,16] value="This should be"
    children[1]: ListItem[17,37]
      children: Paragraph[19,37]
        children: Text[19,36] value="An unordered list"
  children[1]: List[38,77] value=1 ordered
    children[0]: ListItem[38,56]
      children: Paragraph[41,56]
        children: Text[41,55] value="This should be"
    children[1]: ListItem[56,77]
      children: Paragraph[59,77]
        children: Text[59,76] value="An unordered list"
```

## prints {"mode":"beautify"}: code

```
* This should be
* An unordered list

1. This should be
2. An unordered list
```

## prints {"mode":"copy"}: code

```
* This should be
* An unordered list

1. This should be
2. An unordered list

```
