## tokenizes: tokens

```
enter:list-unordered[0,33] enter:list-item[0,16] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] enter:chunk-text[6,15] enter:data[6,15] exit:data[6,15] exit:chunk-text[6,15] exit:list-item[0,16] enter:list-item[16,33] enter:list-item-prefix[16,17] enter:list-item-marker[16,17] exit:list-item-marker[16,17] exit:list-item-prefix[16,17] enter:chunk-text[18,20] enter:data[18,20] exit:data[18,20] exit:chunk-text[18,20] enter:chunk-text[23,32] enter:data[23,32] exit:data[23,32] exit:chunk-text[23,32] exit:list-item[16,33] exit:list-unordered[0,33] end=33
```

## parses: tree

```
Root[0,33]
  children: List[0,33]
    children[0]: ListItem[0,16]
      children: Paragraph[2,16]
        children[0]: Text[2,3] value="1"
        children[1]: Text[3,4] value="\n"
        children[2]: Text[12,15] value="foo"
    children[1]: ListItem[16,33]
      children: Paragraph[18,33]
        children[0]: Text[18,19] value="2"
        children[1]: Break[19,21]
        children[2]: Text[29,32] value="bar"
```

## prints {"mode":"beautify"}: code

```
- 1
  foo
- 2\
  bar
```

## prints {"mode":"copy"}: code

```
- 1
        foo
- 2\
        bar

```
