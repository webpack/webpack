## tokenizes: tokens

```
enter:paragraph[0,10] enter:chunk-text[0,9] enter:data[0,3] exit:data[0,3] enter:hard-break-trailing[3,6] exit:hard-break-trailing[3,6] enter:data[6,9] exit:data[6,9] exit:chunk-text[0,9] exit:paragraph[0,10] enter:line-ending-blank[10,11] exit:line-ending-blank[10,11] enter:paragraph[11,20] enter:chunk-text[11,19] enter:data[11,14] exit:data[11,14] enter:hard-break-escape[14,16] exit:hard-break-escape[14,16] enter:data[16,19] exit:data[16,19] exit:chunk-text[11,19] exit:paragraph[11,20] enter:line-ending-blank[20,21] exit:line-ending-blank[20,21] enter:list-unordered[21,35] enter:list-item[21,35] enter:list-item-prefix[21,22] enter:list-item-marker[21,22] exit:list-item-marker[21,22] exit:list-item-prefix[21,22] enter:chunk-text[23,28] enter:data[23,28] exit:data[23,28] exit:chunk-text[23,28] enter:chunk-text[31,34] enter:data[31,34] exit:data[31,34] exit:chunk-text[31,34] exit:list-item[21,35] exit:list-unordered[21,35] end=35
```

## parses: tree

```
Root[0,35]
  children[0]: Paragraph[0,10]
    children[0]: Text[0,3] value="123"
    children[1]: Break[3,6]
    children[2]: Text[6,9] value="456"
  children[1]: Paragraph[11,20]
    children[0]: Text[11,14] value="123"
    children[1]: Break[14,16]
    children[2]: Text[16,19] value="456"
  children[2]: List[21,35]
    children: ListItem[21,35]
      children: Paragraph[23,35]
        children[0]: Text[23,26] value="123"
        children[1]: Break[26,29]
        children[2]: Text[31,34] value="123"
```

## prints {"mode":"beautify"}: code

```
123\
456

123\
456

- 123\
  123
```

## prints {"mode":"copy"}: code

```
123  
456

123\
456

- 123  
  123

```
