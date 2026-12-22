## tokenizes: tokens

```
enter:paragraph[0,30] enter:chunk-text[0,29] enter:data[0,9] exit:data[0,9] enter:html-text[9,13] exit:html-text[9,13] enter:data[13,14] exit:data[13,14] enter:html-text[14,27] exit:html-text[14,27] enter:data[27,29] exit:data[27,29] exit:chunk-text[0,29] exit:paragraph[0,30] end=30
```

## parses: tree

```
Root[0,30]
  children: Paragraph[0,30]
    children[0]: Text[0,9] value="a <!-- x "
    children[1]: Html[9,13] value="<!B>"
    children[2]: Text[13,14] value=" "
    children[3]: Html[14,27] value="<![CDATA[y]]>"
    children[4]: Text[27,29] value=" c"
```

## prints {"mode":"beautify"}: code

```
a <!-- x <!B> <![CDATA[y]]> c

```
