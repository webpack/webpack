## tokenizes: tokens

```
enter:list-ordered[0,13] enter:list-item[0,13] enter:list-item-prefix[0,2] enter:list-item-value[0,1] exit:list-item-value[0,1] enter:list-item-marker[1,2] exit:list-item-marker[1,2] exit:list-item-prefix[0,2] enter:chunk-text[3,4] enter:data[3,4] exit:data[3,4] exit:chunk-text[3,4] enter:list-ordered[8,13] enter:list-item[8,13] enter:list-item-prefix[8,10] enter:list-item-value[8,9] exit:list-item-value[8,9] enter:list-item-marker[9,10] exit:list-item-marker[9,10] exit:list-item-prefix[8,10] enter:chunk-text[11,12] enter:data[11,12] exit:data[11,12] exit:chunk-text[11,12] exit:list-item[8,13] exit:list-ordered[8,13] exit:list-item[0,13] exit:list-ordered[0,13] enter:line-ending-blank[13,14] exit:line-ending-blank[13,14] enter:paragraph[14,16] enter:chunk-text[14,15] enter:data[14,15] exit:data[14,15] exit:chunk-text[14,15] exit:paragraph[14,16] enter:list-ordered[16,21] enter:list-item[16,21] enter:list-item-prefix[16,18] enter:list-item-value[16,17] exit:list-item-value[16,17] enter:list-item-marker[17,18] exit:list-item-marker[17,18] exit:list-item-prefix[16,18] enter:chunk-text[19,20] enter:data[19,20] exit:data[19,20] exit:chunk-text[19,20] exit:list-item[16,21] exit:list-ordered[16,21] end=21
```

## parses: tree

```
Root[0,21]
  children[0]: List[0,13] value=1 ordered
    children: ListItem[0,13]
      children[0]: Paragraph[3,5]
        children: Text[3,4] value="a"
      children[1]: List[8,13] value=1 ordered
        children: ListItem[8,13]
          children: Paragraph[11,13]
            children: Text[11,12] value="a"
  children[1]: Paragraph[14,21]
    children[0]: Text[14,15] value="a"
    children[1]: Text[15,16] value="\n"
    children[2]: Text[16,20] value="2. a"
```

## prints {"mode":"beautify"}: code

```
1. a
   1. a

a
2. a
```

## prints {"mode":"copy"}: code

```
1. a
   1. a

a
2. a

```
