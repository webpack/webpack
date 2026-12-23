## tokenizes: tokens

```
enter:list-unordered[0,45] enter:list-item[0,45] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,7] enter:data[2,7] exit:data[2,7] exit:chunk-text[2,7] enter:list-unordered[10,45] enter:list-item[10,25] enter:list-item-prefix[10,11] enter:list-item-marker[10,11] exit:list-item-marker[10,11] exit:list-item-prefix[10,11] enter:chunk-text[12,17] enter:data[12,17] exit:data[12,17] exit:chunk-text[12,17] enter:chunk-text[21,24] enter:data[21,24] exit:data[21,24] exit:chunk-text[21,24] exit:list-item[10,25] enter:list-item[27,45] enter:list-item-prefix[27,28] enter:list-item-marker[27,28] exit:list-item-marker[27,28] exit:list-item-prefix[27,28] enter:chunk-text[29,36] enter:data[29,36] exit:data[29,36] exit:chunk-text[29,36] enter:chunk-text[41,44] enter:data[41,44] exit:data[41,44] exit:chunk-text[41,44] exit:list-item[27,45] exit:list-unordered[10,45] exit:list-item[0,45] exit:list-unordered[0,45] end=45
```

## parses: tree

```
Root[0,45]
  children: List[0,45]
    children: ListItem[0,45]
      children[0]: Paragraph[2,8]
        children: Text[2,7] value="outer"
      children[1]: List[10,45]
        children[0]: ListItem[10,25]
          children: Paragraph[12,25]
            children[0]: Text[12,17] value="inner"
            children[1]: Text[17,18] value="\n"
            children[2]: Text[21,24] value="==="
        children[1]: ListItem[27,45]
          children: Heading[29,45] value=1 setext
            children: Text[29,36] value="heading"
```

## prints {"mode":"beautify"}: code

```
- outer
  - inner
    \=\=\=
  - heading
    ===
```

## prints {"mode":"copy"}: code

```
- outer
  - inner
   ===
  - heading
    ===

```
