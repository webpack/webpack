## tokenizes: tokens

```
enter:paragraph[0,39] enter:chunk-text[0,38] enter:data[0,38] exit:data[0,38] exit:chunk-text[0,38] exit:paragraph[0,39] enter:line-ending-blank[39,40] exit:line-ending-blank[39,40] enter:list-unordered[40,58] enter:list-item[40,58] enter:list-item-prefix[40,41] enter:list-item-marker[40,41] exit:list-item-marker[40,41] exit:list-item-prefix[40,41] enter:chunk-text[42,47] enter:data[42,47] exit:data[42,47] exit:chunk-text[42,47] enter:chunk-text[50,57] enter:data[50,57] exit:data[50,57] exit:chunk-text[50,57] exit:list-item[40,58] exit:list-unordered[40,58] end=58
```

## parses: tree

```
Root[0,58]
  children[0]: Paragraph[0,39]
    children: Text[0,38] value="This fails in markdown.pl and upskirt:"
  children[1]: List[40,58]
    children: ListItem[40,58]
      children[0]: Paragraph[42,48]
        children: Text[42,47] value="hello"
      children[1]: Blockquote[50,58]
        children: Paragraph[52,58]
          children: Text[52,57] value="world"
```

## prints {"mode":"beautify"}: code

```
This fails in markdown.pl and upskirt:

* hello
  > world
```

## prints {"mode":"copy"}: code

```
This fails in markdown.pl and upskirt:

* hello
  > world

```
