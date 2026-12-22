## tokenizes: tokens

```
enter:list-unordered[0,26] enter:list-item[0,26] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] enter:list-unordered[8,26] enter:list-item[8,16] enter:list-item-prefix[10,11] enter:list-item-marker[10,11] exit:list-item-marker[10,11] exit:list-item-prefix[10,11] enter:chunk-text[12,15] enter:data[12,15] exit:data[12,15] exit:chunk-text[12,15] exit:list-item[8,16] enter:list-item[18,26] enter:list-item-prefix[20,21] enter:list-item-marker[20,21] exit:list-item-marker[20,21] exit:list-item-prefix[20,21] enter:chunk-text[22,25] enter:data[22,25] exit:data[22,25] exit:chunk-text[22,25] exit:list-item[18,26] exit:list-unordered[8,26] exit:list-item[0,26] exit:list-unordered[0,26] end=26
```

## parses: tree

```
Root[0,26]
  children: List[0,26]
    children: ListItem[0,26]
      children[0]: Paragraph[2,6]
        children: Text[2,5] value="foo"
      children[1]: List[8,26]
        children[0]: ListItem[8,16]
          children: Paragraph[12,16]
            children: Text[12,15] value="bar"
        children[1]: ListItem[18,26]
          children: Paragraph[22,26]
            children: Text[22,25] value="baz"
```

## prints {"mode":"beautify"}: code

```
* foo
  + bar
  + baz
```

## prints {"mode":"copy"}: code

```
* foo
    + bar
    + baz

```
