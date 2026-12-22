## tokenizes: tokens

```
enter:list-unordered[0,33] enter:list-item[0,33] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,6] enter:data[2,6] exit:data[2,6] exit:chunk-text[2,6] enter:line-ending-blank[7,8] exit:line-ending-blank[7,8] enter:chunk-text[10,15] enter:data[10,15] exit:data[10,15] exit:chunk-text[10,15] enter:chunk-text[18,24] enter:data[18,24] exit:data[18,24] exit:chunk-text[18,24] enter:chunk-text[27,32] enter:data[27,32] exit:data[27,32] exit:chunk-text[27,32] exit:list-item[0,33] exit:list-unordered[0,33] enter:line-ending-blank[33,34] exit:line-ending-blank[33,34] enter:paragraph[34,36] enter:chunk-text[34,35] enter:data[34,35] exit:data[34,35] exit:chunk-text[34,35] exit:paragraph[34,36] end=36
```

## parses: tree

```
Root[0,36]
  children[0]: List[0,33]
    children: ListItem[0,33] spread
      children[0]: Paragraph[2,7]
        children: Text[2,6] value="List"
      children[1]: Code[10,33] value="A\n\tB\nC\n" indented
  children[1]: Paragraph[34,36]
    children: Text[34,35] value="a"
```

## prints {"mode":"beautify"}: code

```
- List
  
      A
      	B
      C

a
```

## prints {"mode":"copy"}: code

```
- List

      A
      	B
      C

a

```
