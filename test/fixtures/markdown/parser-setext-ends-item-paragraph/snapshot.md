## tokenizes: tokens

```
enter:list-unordered[0,8] enter:list-item[0,8] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] enter:chunk-text[6,7] enter:data[6,7] exit:data[6,7] exit:chunk-text[6,7] exit:list-item[0,8] exit:list-unordered[0,8] enter:paragraph[8,10] enter:chunk-text[8,9] enter:data[8,9] exit:data[8,9] exit:chunk-text[8,9] exit:paragraph[8,10] enter:line-ending-blank[10,11] exit:line-ending-blank[10,11] enter:list-ordered[11,28] enter:list-item[11,28] enter:list-item-prefix[11,13] enter:list-item-value[11,12] exit:list-item-value[11,12] enter:list-item-marker[12,13] exit:list-item-marker[12,13] exit:list-item-prefix[11,13] enter:chunk-text[14,18] enter:data[14,18] exit:data[14,18] exit:chunk-text[14,18] enter:chunk-text[22,27] enter:data[22,27] exit:data[22,27] exit:chunk-text[22,27] exit:list-item[11,28] exit:list-ordered[11,28] enter:paragraph[28,30] enter:chunk-text[28,29] enter:data[28,29] exit:data[28,29] exit:chunk-text[28,29] exit:paragraph[28,30] end=30
```

## parses: tree

```
Root[0,30]
  children[0]: List[0,8]
    children: ListItem[0,8]
      children: Heading[2,8] value=1 setext
        children: Text[2,3] value="a"
  children[1]: Paragraph[8,10]
    children: Text[8,9] value="&"
  children[2]: List[11,28] value=0 ordered
    children: ListItem[11,28]
      children: List[14,28]
        children: ListItem[14,28]
          children: Heading[17,28] value=1 setext
            children: Text[17,18] value="a"
  children[3]: Paragraph[28,30]
    children: Text[28,29] value="b"
```

## prints {"mode":"beautify"}: code

```
- a
  ===

&

0) - a
     ===

b
```

## prints {"mode":"copy"}: code

```
- a
  =
&

0) -  a
       =
b

```
