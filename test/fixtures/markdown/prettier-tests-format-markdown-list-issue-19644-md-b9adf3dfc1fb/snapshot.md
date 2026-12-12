## tokenizes: tokens

```
enter:list-unordered[0,103] enter:list-item[0,103] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,23] enter:data[2,23] exit:data[2,23] exit:chunk-text[2,23] enter:line-ending-blank[24,25] exit:line-ending-blank[24,25] enter:chunk-text[27,72] enter:data[27,72] exit:data[27,72] exit:chunk-text[27,72] enter:chunk-text[75,102] enter:data[75,102] exit:data[75,102] exit:chunk-text[75,102] exit:list-item[0,103] exit:list-unordered[0,103] end=103
```

## parses: tree

```
Root[0,103]
  children: List[0,103]
    children: ListItem[0,103] spread
      children[0]: Paragraph[2,24]
        children: Text[2,23] value="[x] short first line."
      children[1]: Code[27,103] value="second paragraph at six spaces that wraps\nonto another line here.\n" indented
```

## prints {"mode":"beautify"}: code

```
- [x] short first line.
  
      second paragraph at six spaces that wraps
      onto another line here.
```

## prints {"mode":"copy"}: code

```
- [x] short first line.

      second paragraph at six spaces that wraps
      onto another line here.

```
