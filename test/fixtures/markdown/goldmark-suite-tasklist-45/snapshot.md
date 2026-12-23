## tokenizes: tokens

```
enter:list-unordered[0,10] enter:list-item[0,10] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,9] enter:data[2,6] exit:data[2,6] enter:data[6,9] exit:data[6,9] exit:chunk-text[2,9] exit:list-item[0,10] exit:list-unordered[0,10] end=10
```

## parses: tree

```
Root[0,10]
  children: List[0,10]
    children: ListItem[0,10]
      children: Paragraph[2,10]
        children: Text[2,9] value="[x] [x]"
```

## prints {"mode":"beautify"}: code

```
+ [x] [x]
```

## prints {"mode":"copy"}: code

```
+ [x] [x]

```
