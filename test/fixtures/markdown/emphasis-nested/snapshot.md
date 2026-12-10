## tokenizes: tokens

```
enter:paragraph[0,48] enter:chunk-text[0,47] enter:data[0,1] exit:data[0,1] enter:strong[1,8] enter:attention-sequence[1,3] exit:attention-sequence[1,3] enter:chunk-text[3,6] enter:data[3,6] exit:data[3,6] exit:chunk-text[3,6] enter:attention-sequence[6,8] exit:attention-sequence[6,8] exit:strong[1,8] enter:emphasis[8,15] enter:attention-sequence[8,9] exit:attention-sequence[8,9] enter:chunk-text[9,14] enter:data[9,14] exit:data[9,14] exit:chunk-text[9,14] enter:attention-sequence[14,15] exit:attention-sequence[14,15] exit:emphasis[8,15] enter:data[15,19] exit:data[15,19] enter:strong[19,26] enter:attention-sequence[19,21] exit:attention-sequence[19,21] enter:chunk-text[21,24] enter:data[21,24] exit:data[21,24] exit:chunk-text[21,24] enter:attention-sequence[24,26] exit:attention-sequence[24,26] exit:strong[19,26] enter:data[26,39] exit:data[26,39] enter:emphasis[39,44] enter:attention-sequence[39,40] exit:attention-sequence[39,40] enter:chunk-text[40,43] enter:data[40,43] exit:data[40,43] exit:chunk-text[40,43] enter:attention-sequence[43,44] exit:attention-sequence[43,44] exit:emphasis[39,44] enter:data[44,47] exit:data[44,47] exit:chunk-text[0,47] exit:paragraph[0,48] end=48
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

## prints {"mode":"minify"}: code

```
***foo*** and *bar **baz** qux* and foo_bar_baz
```

## prints {"mode":"beautify"}: code

```
***foo*** and *bar **baz** qux* and foo_bar_baz
```
