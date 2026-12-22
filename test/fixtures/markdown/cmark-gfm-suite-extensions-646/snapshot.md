## tokenizes: tokens

```
enter:paragraph[0,23] enter:chunk-text[0,22] enter:data[0,22] exit:data[0,22] exit:chunk-text[0,22] exit:paragraph[0,23] enter:line-ending-blank[23,24] exit:line-ending-blank[23,24] enter:list-unordered[24,46] enter:list-item[24,37] enter:list-item-prefix[24,25] enter:list-item-marker[24,25] exit:list-item-marker[24,25] exit:list-item-prefix[24,25] enter:chunk-text[26,36] enter:data[26,36] exit:data[26,36] exit:chunk-text[26,36] exit:list-item[24,37] enter:list-item[37,46] enter:list-item-prefix[37,38] enter:list-item-marker[37,38] exit:list-item-marker[37,38] exit:list-item-prefix[37,38] enter:chunk-text[39,45] enter:data[39,45] exit:data[39,45] exit:chunk-text[39,45] exit:list-item[37,46] exit:list-unordered[24,46] end=46
```

## parses: tree

```
Root[0,46]
  children[0]: Paragraph[0,23]
    children: Text[0,22] value="These should not link:"
  children[1]: List[24,46]
    children[0]: ListItem[24,37]
      children: Paragraph[26,37]
        children: Text[26,36] value="@a.b.c@. x"
    children[1]: ListItem[37,46]
      children: Paragraph[39,46]
        children: Text[39,45] value="n@.  b"
```

## prints {"mode":"beautify"}: code

```
These should not link:

* @a.b.c@. x
* n@.  b
```

## prints {"mode":"copy"}: code

```
These should not link:

* @a.b.c@. x
* n@.  b

```
