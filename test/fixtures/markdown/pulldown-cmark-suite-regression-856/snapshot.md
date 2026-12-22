## tokenizes: tokens

```
enter:list-unordered[0,21] enter:list-item[0,10] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,9] enter:data[2,9] exit:data[2,9] exit:chunk-text[2,9] exit:list-item[0,10] enter:line-ending-blank[10,11] exit:line-ending-blank[10,11] enter:list-item[11,21] enter:list-item-prefix[11,12] enter:list-item-marker[11,12] exit:list-item-marker[11,12] exit:list-item-prefix[11,12] enter:chunk-text[13,20] enter:data[13,20] exit:data[13,20] exit:chunk-text[13,20] exit:list-item[11,21] exit:list-unordered[0,21] enter:line-ending-blank[21,22] exit:line-ending-blank[21,22] enter:paragraph[22,26] enter:chunk-text[22,25] enter:data[22,25] exit:data[22,25] exit:chunk-text[22,25] exit:paragraph[22,26] end=26
```

## parses: tree

```
Root[0,26]
  children[0]: List[0,21] spread
    children[0]: ListItem[0,10]
      children: Paragraph[2,10]
        children: Text[2,9] value="[ ] foo"
    children[1]: ListItem[11,21]
      children: Paragraph[13,21]
        children: Text[13,20] value="[ ] bar"
  children[1]: Paragraph[22,26]
    children: Text[22,25] value="baz"
```

## prints {"mode":"beautify"}: code

```
* [ ] foo

* [ ] bar

baz
```

## prints {"mode":"copy"}: code

```
* [ ] foo

* [ ] bar

baz

```
