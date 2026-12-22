## tokenizes: tokens

```
enter:list-unordered[0,5] enter:list-item[0,5] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[3,4] enter:data[3,4] exit:data[3,4] exit:chunk-text[3,4] exit:list-item[0,5] exit:list-unordered[0,5] enter:html-flow[5,18] exit:html-flow[5,18] enter:line-ending-blank[18,19] exit:line-ending-blank[18,19] enter:list-unordered[19,26] enter:list-item[19,26] enter:list-item-prefix[19,20] enter:list-item-marker[19,20] exit:list-item-marker[19,20] exit:list-item-prefix[19,20] enter:chunk-text[22,25] enter:data[22,25] exit:data[22,25] exit:chunk-text[22,25] exit:list-item[19,26] exit:list-unordered[19,26] enter:html-flow[26,32] exit:html-flow[26,32] end=32
```

## parses: tree

```
Root[0,32]
  children[0]: List[0,5]
    children: ListItem[0,5]
      children: Paragraph[3,5]
        children: Text[3,4] value="!"
  children[1]: Html[5,18] value="  <!-- a -->\n"
  children[2]: List[19,26]
    children: ListItem[19,26]
      children: ThematicBreak[22,26]
  children[3]: Html[26,32] value="  <a>\n"
```

## prints {"mode":"beautify"}: code

```
*  !

  <!-- a -->

*  ---

  <a>

```

## prints {"mode":"copy"}: code

```
*  !
  <!-- a -->

*  ---
  <a>

```
