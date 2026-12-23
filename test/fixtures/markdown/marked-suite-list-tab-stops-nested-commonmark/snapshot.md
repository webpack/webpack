## tokenizes: tokens

```
enter:list-unordered[0,26] enter:list-item[0,26] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,7] enter:data[2,7] exit:data[2,7] exit:chunk-text[2,7] enter:list-unordered[10,26] enter:list-item[10,26] enter:list-item-prefix[10,11] enter:list-item-marker[10,11] exit:list-item-marker[10,11] exit:list-item-prefix[10,11] enter:chunk-text[12,15] enter:data[12,15] exit:data[12,15] exit:chunk-text[12,15] enter:line-ending-blank[16,17] exit:line-ending-blank[16,17] enter:chunk-text[21,25] enter:data[21,25] exit:data[21,25] exit:chunk-text[21,25] exit:list-item[10,26] exit:list-unordered[10,26] exit:list-item[0,26] exit:list-unordered[0,26] end=26
```

## parses: tree

```
Root[0,26]
  children: List[0,26]
    children: ListItem[0,26]
      children[0]: Paragraph[2,8]
        children: Text[2,7] value="outer"
      children[1]: List[10,26]
        children: ListItem[10,26] spread
          children[0]: Paragraph[12,16]
            children: Text[12,15] value="foo"
          children[1]: Code[21,26] value="bar\n" indented
```

## prints {"mode":"beautify"}: code

```
- outer
  - foo
    
        bar
```

## prints {"mode":"copy"}: code

```
- outer
  - foo

    	bar

```
