## tokenizes: tokens

```
enter:paragraph[0,18] enter:chunk-text[0,17] enter:html-text[0,5] exit:html-text[0,5] enter:character-escape[5,7] exit:character-escape[5,7] enter:data[7,9] exit:data[7,9] enter:html-text[9,15] exit:html-text[9,15] enter:character-escape[15,17] exit:character-escape[15,17] exit:chunk-text[0,17] exit:paragraph[0,18] end=18
```

## parses: tree

```
Root[0,18]
  children: Paragraph[0,18]
    children[0]: Html[0,5] value="<sup>"
    children[1]: Text[5,7] value="*"
    children[2]: Text[7,9] value="hi"
    children[3]: Html[9,15] value="</sup>"
    children[4]: Text[15,17] value="_"
```

## prints {"mode":"beautify"}: code

```
<sup>\*hi</sup>\_

```
