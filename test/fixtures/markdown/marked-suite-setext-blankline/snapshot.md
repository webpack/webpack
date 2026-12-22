## tokenizes: tokens

```
enter:paragraph[0,2] enter:chunk-text[0,1] enter:data[0,1] exit:data[0,1] exit:chunk-text[0,1] exit:paragraph[0,2] enter:line-ending-blank[2,4] exit:line-ending-blank[2,4] enter:paragraph[4,6] enter:chunk-text[4,5] enter:data[4,5] exit:data[4,5] exit:chunk-text[4,5] exit:paragraph[4,6] enter:line-ending-blank[6,8] exit:line-ending-blank[6,8] enter:paragraph[8,10] enter:chunk-text[8,9] enter:data[8,9] exit:data[8,9] exit:chunk-text[8,9] exit:paragraph[8,10] enter:line-ending-blank[10,11] exit:line-ending-blank[10,11] enter:paragraph[11,13] enter:chunk-text[11,12] enter:data[11,12] exit:data[11,12] exit:chunk-text[11,12] exit:paragraph[11,13] enter:line-ending-blank[13,15] exit:line-ending-blank[13,15] enter:paragraph[15,17] enter:chunk-text[15,16] enter:data[15,16] exit:data[15,16] exit:chunk-text[15,16] exit:paragraph[15,17] enter:line-ending-blank[17,19] exit:line-ending-blank[17,19] enter:list-unordered[19,21] enter:list-item[19,21] enter:list-item-prefix[19,20] enter:list-item-marker[19,20] exit:list-item-marker[19,20] exit:list-item-prefix[19,20] exit:list-item[19,21] exit:list-unordered[19,21] end=21
```

## parses: tree

```
Root[0,21]
  children[0]: Paragraph[0,2]
    children: Text[0,1] value="a"
  children[1]: Paragraph[4,6]
    children: Text[4,5] value="b"
  children[2]: Paragraph[8,10]
    children: Text[8,9] value="="
  children[3]: Paragraph[11,13]
    children: Text[11,12] value="a"
  children[4]: Paragraph[15,17]
    children: Text[15,16] value="b"
  children[5]: List[19,21]
    children: ListItem[19,21]
```

## prints {"mode":"beautify"}: code

```
a

b

\=

a

b

- 
```

## prints {"mode":"copy"}: code

```
a
 
b
 
=

a
 
b
 
-

```
