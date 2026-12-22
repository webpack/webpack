## tokenizes: tokens

```
enter:code-indented[0,14] exit:code-indented[0,14] enter:list-ordered[14,80] enter:list-item[14,29] enter:list-item-prefix[17,20] enter:list-item-value[17,19] exit:list-item-value[17,19] enter:list-item-marker[19,20] exit:list-item-marker[19,20] exit:list-item-prefix[17,20] enter:chunk-text[21,28] enter:data[21,28] exit:data[21,28] exit:chunk-text[21,28] exit:list-item[14,29] enter:list-item[29,45] enter:list-item-prefix[31,35] enter:list-item-value[31,34] exit:list-item-value[31,34] enter:list-item-marker[34,35] exit:list-item-marker[34,35] exit:list-item-prefix[31,35] enter:chunk-text[36,44] enter:data[36,44] exit:data[36,44] exit:chunk-text[36,44] exit:list-item[29,45] enter:list-item[45,62] enter:list-item-prefix[46,51] enter:list-item-value[46,50] exit:list-item-value[46,50] enter:list-item-marker[50,51] exit:list-item-marker[50,51] exit:list-item-prefix[46,51] enter:chunk-text[52,61] enter:data[52,61] exit:data[52,61] exit:chunk-text[52,61] exit:list-item[45,62] enter:list-item[62,80] enter:list-item-prefix[62,68] enter:list-item-value[62,67] exit:list-item-value[62,67] enter:list-item-marker[67,68] exit:list-item-marker[67,68] exit:list-item-prefix[62,68] enter:chunk-text[69,79] enter:data[69,79] exit:data[69,79] exit:chunk-text[69,79] exit:list-item[62,80] exit:list-ordered[14,80] end=80
```

## parses: tree

```
Root[0,80]
  children[0]: Code[0,14] value="1. Item 1\n" indented
  children[1]: List[14,80] value=10 ordered
    children[0]: ListItem[14,29]
      children: Paragraph[21,29]
        children: Text[21,28] value="Item 10"
    children[1]: ListItem[29,45]
      children: Paragraph[36,45]
        children: Text[36,44] value="Item 100"
    children[2]: ListItem[45,62]
      children: Paragraph[52,62]
        children: Text[52,61] value="Item 1000"
    children[3]: ListItem[62,80]
      children: Paragraph[69,80]
        children: Text[69,79] value="Item 10000"
```

## prints {"mode":"beautify"}: code

```
    1. Item 1

10. Item 10
11. Item 100
12. Item 1000
13. Item 10000
```

## prints {"mode":"copy"}: code

```
    1. Item 1
   10. Item 10
  100. Item 100
 1000. Item 1000
10000. Item 10000

```
