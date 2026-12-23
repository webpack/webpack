## tokenizes: tokens

```
enter:list-ordered[0,45] enter:list-item[0,45] enter:list-item-prefix[0,2] enter:list-item-value[0,1] exit:list-item-value[0,1] enter:list-item-marker[1,2] exit:list-item-marker[1,2] exit:list-item-prefix[0,2] enter:chunk-text[3,7] enter:data[3,7] exit:data[3,7] exit:chunk-text[3,7] enter:line-ending-blank[8,9] exit:line-ending-blank[8,9] enter:chunk-text[12,17] enter:data[12,17] exit:data[12,17] exit:chunk-text[12,17] enter:chunk-text[21,23] enter:data[21,23] exit:data[21,23] exit:chunk-text[21,23] enter:line-ending-blank[24,25] exit:line-ending-blank[24,25] enter:chunk-text[28,30] enter:data[28,30] exit:data[28,30] exit:chunk-text[28,30] enter:chunk-text[34,38] enter:data[34,38] exit:data[34,38] exit:chunk-text[34,38] enter:chunk-text[42,44] enter:data[42,44] exit:data[42,44] exit:chunk-text[42,44] exit:list-item[0,45] exit:list-ordered[0,45] end=45
```

## parses: tree

```
Root[0,45]
  children: List[0,45] value=1 ordered
    children: ListItem[0,45] spread
      children[0]: Paragraph[3,8]
        children: Text[3,7] value="item"
      children[1]: Html[12,39] value=" <!--\n a\n\n b\n -->\n"
      children[2]: Paragraph[42,45]
        children: Text[43,44] value="c"
```

## prints {"mode":"beautify"}: code

```
1. item
   
    <!--
    a
   
    b
    -->
   
   c

```

## prints {"mode":"copy"}: code

```
1. item

    <!--
    a

    b
    -->
    c

```
