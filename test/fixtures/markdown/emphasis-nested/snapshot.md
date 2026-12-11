## tokenizes: tokens

```
enter:paragraph[0,48] enter:chunk-text[0,47] enter:data[0,14] exit:data[0,14] enter:emphasis[14,31] enter:attention-sequence[14,15] exit:attention-sequence[14,15] enter:chunk-text[15,30] enter:data[15,19] exit:data[15,19] enter:strong[19,26] enter:attention-sequence[19,21] exit:attention-sequence[19,21] enter:chunk-text[21,24] enter:data[21,24] exit:data[21,24] exit:chunk-text[21,24] enter:attention-sequence[24,26] exit:attention-sequence[24,26] exit:strong[19,26] enter:data[26,30] exit:data[26,30] exit:chunk-text[15,30] enter:attention-sequence[30,31] exit:attention-sequence[30,31] exit:emphasis[14,31] enter:data[31,47] exit:data[31,47] exit:chunk-text[0,47] exit:paragraph[0,48] end=48
```

## parses: tree

```
Root[0,48]
  children: Paragraph[0,48]
    children[0]: Emphasis[0,9]
      children: Strong[1,8]
        children: Text[3,6] value="foo"
    children[1]: Text[9,14] value=" and "
    children[2]: Emphasis[14,31]
      children[0]: Text[15,19] value="bar "
      children[1]: Strong[19,26]
        children: Text[21,24] value="baz"
      children[2]: Text[26,30] value=" qux"
    children[3]: Text[31,47] value=" and foo_bar_baz"
```

## prints {"mode":"beautify"}: code

```
***foo*** and *bar **baz** qux* and foo_bar_baz
```
