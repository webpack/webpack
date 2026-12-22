## tokenizes: tokens

```
enter:list-unordered[0,8] enter:list-item[0,8] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,7] enter:data[2,7] exit:data[2,7] exit:chunk-text[2,7] exit:list-item[0,8] exit:list-unordered[0,8] enter:line-ending-blank[8,9] exit:line-ending-blank[8,9] enter:thematic-break[9,15] exit:thematic-break[9,15] enter:line-ending-blank[15,16] exit:line-ending-blank[15,16] enter:list-unordered[16,24] enter:list-item[16,24] enter:list-item-prefix[16,17] enter:list-item-marker[16,17] exit:list-item-marker[16,17] exit:list-item-prefix[16,17] enter:chunk-text[18,23] enter:data[18,23] exit:data[18,23] exit:chunk-text[18,23] exit:list-item[16,24] exit:list-unordered[16,24] end=24
```

## parses: tree

```
Root[0,24]
  children[0]: List[0,8]
    children: ListItem[0,8]
      children: List[2,8]
        children: ListItem[2,8]
          children: List[4,8]
            children: ListItem[4,8]
              children: Paragraph[6,8]
                children: Text[6,7] value="a"
  children[1]: ThematicBreak[9,15]
  children[2]: List[16,24]
    children: ListItem[16,24]
      children: List[18,24]
        children: ListItem[18,24]
          children: List[20,24]
            children: ListItem[20,24]
              children: List[22,24]
                children: ListItem[22,24]
```

## prints {"mode":"beautify"}: code

```
- - - a

***

* - * - 
```

## prints {"mode":"copy"}: code

```
- - - a

- - -

* - * -

```
