## tokenizes: tokens

```
enter:paragraph[0,5] enter:chunk-text[0,4] enter:data[0,4] exit:data[0,4] exit:chunk-text[0,4] exit:paragraph[0,5] enter:list-unordered[5,19] enter:list-item[5,19] enter:list-item-prefix[5,6] enter:list-item-marker[5,6] exit:list-item-marker[5,6] exit:list-item-prefix[5,6] enter:chunk-text[7,8] enter:data[7,8] exit:data[7,8] exit:chunk-text[7,8] enter:chunk-text[11,14] enter:data[11,14] exit:data[11,14] exit:chunk-text[11,14] enter:list-unordered[17,19] enter:list-item[17,19] enter:list-item-prefix[17,18] enter:list-item-marker[17,18] exit:list-item-marker[17,18] exit:list-item-prefix[17,18] exit:list-item[17,19] exit:list-unordered[17,19] exit:list-item[5,19] exit:list-unordered[5,19] end=19
```

## parses: tree

```
Root[0,19]
  children[0]: Paragraph[0,5]
    children: Text[0,4] value="x  2"
  children[1]: List[5,19]
    children: ListItem[5,19]
      children: Heading[7,19] value=2 setext
        children[0]: Text[7,8] value="x"
        children[1]: Text[8,9] value="\n"
        children[2]: Text[12,14] value="{}"
```

## prints {"mode":"beautify"}: code

```
x  2

- x
  {}
  ---
```

## prints {"mode":"copy"}: code

```
x  2
- x
   {}
  -

```
