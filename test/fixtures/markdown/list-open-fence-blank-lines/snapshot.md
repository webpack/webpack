## tokenizes: tokens

```
enter:list-unordered[0,26] enter:list-item[0,22] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] enter:chunk-text[8,9] enter:data[8,9] exit:data[8,9] exit:chunk-text[8,9] enter:line-ending-blank[10,11] exit:line-ending-blank[10,11] enter:line-ending-blank[11,12] exit:line-ending-blank[11,12] enter:chunk-text[14,15] enter:data[14,15] exit:data[14,15] exit:chunk-text[14,15] enter:chunk-text[18,21] enter:data[18,21] exit:data[18,21] exit:chunk-text[18,21] exit:list-item[0,22] enter:list-item[22,26] enter:list-item-prefix[22,23] enter:list-item-marker[22,23] exit:list-item-marker[22,23] exit:list-item-prefix[22,23] enter:chunk-text[24,25] enter:data[24,25] exit:data[24,25] exit:chunk-text[24,25] exit:list-item[22,26] exit:list-unordered[0,26] enter:line-ending-blank[26,27] exit:line-ending-blank[26,27] enter:list-ordered[27,53] enter:list-item[27,48] enter:list-item-prefix[27,29] enter:list-item-value[27,28] exit:list-item-value[27,28] enter:list-item-marker[28,29] exit:list-item-marker[28,29] exit:list-item-prefix[27,29] enter:chunk-text[30,34] enter:data[30,34] exit:data[30,34] exit:chunk-text[30,34] enter:line-ending-blank[35,36] exit:line-ending-blank[35,36] enter:chunk-text[39,40] enter:data[39,40] exit:data[39,40] exit:chunk-text[39,40] enter:chunk-text[44,47] enter:data[44,47] exit:data[44,47] exit:chunk-text[44,47] exit:list-item[27,48] enter:list-item[48,53] enter:list-item-prefix[48,50] enter:list-item-value[48,49] exit:list-item-value[48,49] enter:list-item-marker[49,50] exit:list-item-marker[49,50] exit:list-item-prefix[48,50] enter:chunk-text[51,52] enter:data[51,52] exit:data[51,52] exit:chunk-text[51,52] exit:list-item[48,53] exit:list-ordered[27,53] end=53
```

## parses: tree

```
Root[0,53]
  children[0]: List[0,26]
    children[0]: ListItem[0,22]
      children: Code[2,22] value="a\n\n\nb\n"
    children[1]: ListItem[22,26]
      children: Paragraph[24,26]
        children: Text[24,25] value="c"
  children[1]: List[27,53] value=1 ordered
    children[0]: ListItem[27,48]
      children: Html[30,48] value="<!--\n\nd\n-->\n"
    children[1]: ListItem[48,53]
      children: Paragraph[51,53]
        children: Text[51,52] value="e"
```

## prints {"mode":"beautify"}: code

````
- ```
  a
  
  
  b
  ```
- c

1. <!--
   
   d
   -->
2. e

````

## prints {"mode":"copy"}: code

````
- ```
  a


  b
  ```
- c

1. <!--

   d
   -->
2. e

````
