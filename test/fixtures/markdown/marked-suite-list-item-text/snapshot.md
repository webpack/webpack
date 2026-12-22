## tokenizes: tokens

```
enter:list-unordered[0,23] enter:list-item[0,23] enter:list-item-prefix[2,3] enter:list-item-marker[2,3] exit:list-item-marker[2,3] exit:list-item-prefix[2,3] enter:chunk-text[4,9] enter:data[4,9] exit:data[4,9] exit:chunk-text[4,9] enter:line-ending-blank[10,11] exit:line-ending-blank[10,11] enter:list-unordered[15,23] enter:list-item[15,23] enter:list-item-prefix[15,16] enter:list-item-marker[15,16] exit:list-item-marker[15,16] exit:list-item-prefix[15,16] enter:chunk-text[17,22] enter:data[17,22] exit:data[17,22] exit:chunk-text[17,22] exit:list-item[15,23] exit:list-unordered[15,23] exit:list-item[0,23] exit:list-unordered[0,23] enter:line-ending-blank[23,24] exit:line-ending-blank[23,24] enter:paragraph[24,31] enter:chunk-text[24,30] enter:data[24,30] exit:data[24,30] exit:chunk-text[24,30] exit:paragraph[24,31] end=31
```

## parses: tree

```
Root[0,31]
  children[0]: List[0,23]
    children: ListItem[0,23] spread
      children[0]: Paragraph[4,10]
        children: Text[4,9] value="item1"
      children[1]: List[15,23]
        children: ListItem[15,23]
          children: Paragraph[17,23]
            children: Text[17,22] value="item2"
  children[1]: Paragraph[24,31]
    children: Text[26,30] value="text"
```

## prints {"mode":"beautify"}: code

```
* item1
  
  * item2

text
```

## prints {"mode":"copy"}: code

```
  * item1

    * item2

  text

```
