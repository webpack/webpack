## tokenizes: tokens

```
enter:list-unordered[0,15] enter:list-item[0,4] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] exit:list-item[0,4] enter:list-item[4,6] enter:list-item-prefix[4,5] enter:list-item-marker[4,5] exit:list-item-marker[4,5] exit:list-item-prefix[4,5] exit:list-item[4,6] enter:line-ending-blank[6,7] exit:line-ending-blank[6,7] enter:line-ending-blank[7,10] exit:line-ending-blank[7,10] enter:line-ending-blank[10,12] exit:line-ending-blank[10,12] enter:list-item[12,15] enter:list-item-prefix[12,13] enter:list-item-marker[12,13] exit:list-item-marker[12,13] exit:list-item-prefix[12,13] enter:chunk-text[14,15] enter:data[14,15] exit:data[14,15] exit:chunk-text[14,15] exit:list-item[12,15] exit:list-unordered[0,15] end=15
```

## parses: tree

```
Root[0,15]
  children: List[0,15] spread
    children[0]: ListItem[0,4]
      children: Paragraph[2,4]
        children: Text[2,3] value="a"
    children[1]: ListItem[4,6]
    children[2]: ListItem[12,15]
      children: Paragraph[14,15]
        children: Text[14,15] value="b"
```

## prints {"mode":"beautify"}: code

```
* a

* 

* b
```

## prints {"mode":"copy"}: code

```
* a
*

  
	
* b
```
