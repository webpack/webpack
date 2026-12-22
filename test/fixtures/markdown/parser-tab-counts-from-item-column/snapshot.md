## tokenizes: tokens

```
enter:list-unordered[0,12] enter:list-item[0,12] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] enter:line-ending-blank[4,5] exit:line-ending-blank[4,5] enter:chunk-text[7,11] enter:data[7,11] exit:data[7,11] exit:chunk-text[7,11] exit:list-item[0,12] exit:list-unordered[0,12] end=12
```

## parses: tree

```
Root[0,12]
  children: List[0,12]
    children: ListItem[0,12] spread
      children[0]: Paragraph[2,4]
        children: Text[2,3] value="d"
      children[1]: Paragraph[7,12]
        children: Text[8,11] value="foo"
```

## prints {"mode":"beautify"}: code

```
- d
  
  foo
```

## prints {"mode":"copy"}: code

```
- d

  	foo

```
