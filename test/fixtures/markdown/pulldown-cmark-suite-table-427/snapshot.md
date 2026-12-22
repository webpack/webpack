## tokenizes: tokens

```
enter:paragraph[0,7] enter:chunk-text[0,6] enter:data[0,6] exit:data[0,6] exit:chunk-text[0,6] exit:paragraph[0,7] enter:list-unordered[7,19] enter:list-item[7,19] enter:list-item-prefix[7,8] enter:list-item-marker[7,8] exit:list-item-marker[7,8] exit:list-item-prefix[7,8] enter:chunk-text[9,12] enter:data[9,12] exit:data[9,12] exit:chunk-text[9,12] enter:chunk-text[13,18] enter:data[13,18] exit:data[13,18] exit:chunk-text[13,18] exit:list-item[7,19] exit:list-unordered[7,19] end=19
```

## parses: tree

```
Root[0,19]
  children[0]: Paragraph[0,7]
    children: Text[0,6] value="a | b\\"
  children[1]: List[7,19]
    children: ListItem[7,19]
      children: Paragraph[9,19]
        children[0]: Text[9,12] value="| -"
        children[1]: Text[12,13] value="\n"
        children[2]: Text[13,18] value="1 | 2"
```

## prints {"mode":"beautify"}: code

```
a | b\

- | -
  1 | 2
```

## prints {"mode":"copy"}: code

```
a | b\
- | -
1 | 2

```
