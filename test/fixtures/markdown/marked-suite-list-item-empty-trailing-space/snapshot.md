## tokenizes: tokens

```
enter:list-unordered[0,3] enter:list-item[0,3] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] exit:list-item[0,3] exit:list-unordered[0,3] enter:line-ending-blank[3,4] exit:line-ending-blank[3,4] enter:list-unordered[4,7] enter:list-item[4,7] enter:list-item-prefix[4,5] enter:list-item-marker[4,5] exit:list-item-marker[4,5] exit:list-item-prefix[4,5] exit:list-item[4,7] exit:list-unordered[4,7] enter:line-ending-blank[7,8] exit:line-ending-blank[7,8] enter:list-ordered[8,12] enter:list-item[8,12] enter:list-item-prefix[8,10] enter:list-item-value[8,9] exit:list-item-value[8,9] enter:list-item-marker[9,10] exit:list-item-marker[9,10] exit:list-item-prefix[8,10] exit:list-item[8,12] exit:list-ordered[8,12] enter:line-ending-blank[12,13] exit:line-ending-blank[12,13] enter:list-ordered[13,17] enter:list-item[13,17] enter:list-item-prefix[13,15] enter:list-item-value[13,14] exit:list-item-value[13,14] enter:list-item-marker[14,15] exit:list-item-marker[14,15] exit:list-item-prefix[13,15] exit:list-item[13,17] exit:list-ordered[13,17] enter:line-ending-blank[17,18] exit:line-ending-blank[17,18] enter:paragraph[18,22] enter:chunk-text[18,21] enter:data[18,21] exit:data[18,21] exit:chunk-text[18,21] exit:paragraph[18,22] enter:list-unordered[22,25] enter:list-item[22,25] enter:list-item-prefix[22,23] enter:list-item-marker[22,23] exit:list-item-marker[22,23] exit:list-item-prefix[22,23] exit:list-item[22,25] exit:list-unordered[22,25] enter:line-ending-blank[25,26] exit:line-ending-blank[25,26] enter:paragraph[26,30] enter:chunk-text[26,29] enter:data[26,29] exit:data[26,29] exit:chunk-text[26,29] exit:paragraph[26,30] enter:list-ordered[30,34] enter:list-item[30,34] enter:list-item-prefix[30,32] enter:list-item-value[30,31] exit:list-item-value[30,31] enter:list-item-marker[31,32] exit:list-item-marker[31,32] exit:list-item-prefix[30,32] exit:list-item[30,34] exit:list-ordered[30,34] end=34
```

## parses: tree

```
Root[0,34]
  children[0]: List[0,3]
    children: ListItem[0,3]
  children[1]: List[4,7]
    children: ListItem[4,7]
  children[2]: List[8,12] value=1 ordered
    children: ListItem[8,12]
  children[3]: List[13,17] value=1 ordered
    children: ListItem[13,17]
  children[4]: Paragraph[18,25]
    children[0]: Text[18,21] value="foo"
    children[1]: Text[21,22] value="\n"
    children[2]: Text[22,23] value="+"
  children[5]: Paragraph[26,34]
    children[0]: Text[26,29] value="bar"
    children[1]: Text[29,30] value="\n"
    children[2]: Text[30,32] value="1."
```

## prints {"mode":"beautify"}: code

```
- 

* 

1. 

1) 

foo
+

bar
1.
```

## prints {"mode":"copy"}: code

```
- 

* 

1. 

1) 

foo
+ 

bar
1. 

```
