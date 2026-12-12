## tokenizes: tokens

```
enter:list-unordered[0,15] enter:list-item[0,15] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,7] enter:data[2,7] exit:data[2,7] exit:chunk-text[2,7] enter:line-ending-blank[8,9] exit:line-ending-blank[8,9] enter:list-unordered[11,15] enter:list-item[11,15] enter:list-item-prefix[11,12] enter:list-item-marker[11,12] exit:list-item-marker[11,12] exit:list-item-prefix[11,12] enter:chunk-text[13,14] enter:data[13,14] exit:data[13,14] exit:chunk-text[13,14] exit:list-item[11,15] exit:list-unordered[11,15] exit:list-item[0,15] exit:list-unordered[0,15] end=15
```

## parses: tree

```
Root[0,15]
  children: List[0,15]
    children: ListItem[0,15] spread
      children[0]: Code[2,8] value="a\n" indented
      children[1]: List[11,15]
        children: ListItem[11,15]
          children: Paragraph[13,15]
            children: Text[13,14] value="b"
```

## prints {"mode":"beautify"}: code

```
-     a
  
  - b
```

## prints {"mode":"copy"}: code

```
-     a

  - b

```
