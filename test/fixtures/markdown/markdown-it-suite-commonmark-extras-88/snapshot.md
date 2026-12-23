## tokenizes: tokens

```
enter:paragraph[0,14] enter:chunk-text[0,13] enter:data[0,3] exit:data[0,3] enter:strong[3,9] enter:attention-sequence[3,5] exit:attention-sequence[3,5] enter:chunk-text[5,7] enter:data[5,7] exit:data[5,7] exit:chunk-text[5,7] enter:attention-sequence[7,9] exit:attention-sequence[7,9] exit:strong[3,9] enter:html-text[9,13] exit:html-text[9,13] exit:chunk-text[0,13] exit:paragraph[0,14] end=14
```

## parses: tree

```
Root[0,14]
  children: Paragraph[0,14]
    children[0]: Text[0,3] value="an "
    children[1]: Strong[3,9]
      children: Text[5,7] value="(:"
    children[2]: Html[9,13] value="<br>"
```

## prints {"mode":"beautify"}: code

```
an **(:**<br>

```
