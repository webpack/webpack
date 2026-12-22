## tokenizes: tokens

```
enter:list-unordered[0,18] enter:list-item[0,18] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] enter:line-ending-blank[6,7] exit:line-ending-blank[6,7] enter:chunk-text[9,17] enter:data[9,17] exit:data[9,17] exit:chunk-text[9,17] exit:list-item[0,18] exit:list-unordered[0,18] end=18
```

## parses: tree

```
Root[0,18]
  children: List[0,18]
    children: ListItem[0,18] spread
      children[0]: Paragraph[2,6]
        children: Text[2,5] value="foo"
      children[1]: Paragraph[9,18]
        children: Text[10,17] value="bar\tbaz"
```

## prints {"mode":"beautify"}: code

```
- foo
  
  bar	baz
```

## prints {"mode":"copy"}: code

```
- foo

  	bar	baz

```
