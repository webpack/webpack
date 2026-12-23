## tokenizes: tokens

```
enter:list-unordered[0,37] enter:list-item[0,29] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,6] enter:data[2,6] exit:data[2,6] exit:chunk-text[2,6] enter:chunk-text[9,13] enter:data[9,13] exit:data[9,13] exit:chunk-text[9,13] enter:chunk-text[16,22] enter:data[16,22] exit:data[16,22] exit:chunk-text[16,22] enter:chunk-text[25,28] enter:data[25,28] exit:data[25,28] exit:chunk-text[25,28] exit:list-item[0,29] enter:list-item[29,37] enter:list-item-prefix[29,30] enter:list-item-marker[29,30] exit:list-item-marker[29,30] exit:list-item-prefix[29,30] enter:chunk-text[31,36] enter:data[31,36] exit:data[31,36] exit:chunk-text[31,36] exit:list-item[29,37] exit:list-unordered[0,37] end=37
```

## parses: tree

```
Root[0,37]
  children: List[0,37]
    children[0]: ListItem[0,29]
      children[0]: Paragraph[2,7]
        children: Text[2,6] value="test"
      children[1]: Html[9,29] value="<!--\n  Test\n-->\n"
    children[1]: ListItem[29,37]
      children: Paragraph[31,37]
        children: Text[31,36] value="test2"
```

## prints {"mode":"beautify"}: code

```
- test
  <!--
    Test
  -->
- test2

```
