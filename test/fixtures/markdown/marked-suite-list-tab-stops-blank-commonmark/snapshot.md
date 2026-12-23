## tokenizes: tokens

```
enter:list-unordered[0,17] enter:list-item[0,17] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] enter:line-ending-blank[6,10] exit:line-ending-blank[6,10] enter:chunk-text[12,16] enter:data[12,16] exit:data[12,16] exit:chunk-text[12,16] exit:list-item[0,17] exit:list-unordered[0,17] end=17
```

## parses: tree

```
Root[0,17]
  children: List[0,17]
    children: ListItem[0,17] spread
      children[0]: Paragraph[2,6]
        children: Text[2,5] value="foo"
      children[1]: Paragraph[12,17]
        children: Text[13,16] value="bar"
```

## prints {"mode":"beautify"}: code

```
- foo
  
  bar
```

## prints {"mode":"copy"}: code

```
- foo
  	
  	bar

```
