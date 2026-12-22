## tokenizes: tokens

```
enter:list-unordered[0,14] enter:list-item[0,14] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,7] enter:data[2,7] exit:data[2,7] exit:chunk-text[2,7] enter:list-unordered[10,14] enter:list-item[10,14] enter:list-item-prefix[12,13] enter:list-item-marker[12,13] exit:list-item-marker[12,13] exit:list-item-prefix[12,13] exit:list-item[10,14] exit:list-unordered[10,14] exit:list-item[0,14] exit:list-unordered[0,14] enter:line-ending-blank[14,15] exit:line-ending-blank[14,15] enter:thematic-break[15,19] exit:thematic-break[15,19] enter:line-ending-blank[19,20] exit:line-ending-blank[19,20] enter:list-unordered[20,45] enter:list-item[20,45] enter:list-item-prefix[20,21] enter:list-item-marker[20,21] exit:list-item-marker[20,21] exit:list-item-prefix[20,21] enter:chunk-text[22,27] enter:data[22,27] exit:data[22,27] exit:chunk-text[22,27] enter:list-unordered[30,45] enter:list-item[30,39] enter:list-item-prefix[32,33] enter:list-item-marker[32,33] exit:list-item-marker[32,33] exit:list-item-prefix[32,33] enter:chunk-text[34,38] enter:data[34,38] exit:data[34,38] exit:chunk-text[34,38] exit:list-item[30,39] enter:list-item[41,45] enter:list-item-prefix[43,44] enter:list-item-marker[43,44] exit:list-item-marker[43,44] exit:list-item-prefix[43,44] exit:list-item[41,45] exit:list-unordered[30,45] exit:list-item[20,45] exit:list-unordered[20,45] end=45
```

## parses: tree

```
Root[0,45]
  children[0]: List[0,14]
    children: ListItem[0,14]
      children: Heading[2,14] value=2 setext
        children: Text[2,7] value="title"
  children[1]: ThematicBreak[15,19]
  children[2]: List[20,45]
    children: ListItem[20,45]
      children[0]: Paragraph[22,28]
        children: Text[22,27] value="title"
      children[1]: List[30,45]
        children[0]: ListItem[30,39]
          children: Paragraph[34,39]
            children: Text[34,38] value="desc"
        children[1]: ListItem[41,45]
```

## prints {"mode":"beautify"}: code

```
- title
  ---

***

- title
  - desc
  - 
```

## prints {"mode":"copy"}: code

```
- title
    -

---

- title
    - desc
    -

```
