## tokenizes: tokens

```
enter:paragraph[0,12] enter:chunk-text[0,11] enter:data[0,11] exit:data[0,11] exit:chunk-text[0,11] exit:paragraph[0,12] enter:line-ending-blank[12,13] exit:line-ending-blank[12,13] enter:paragraph[13,40] enter:chunk-text[13,40] enter:data[13,18] exit:data[13,18] enter:emphasis[18,34] enter:attention-sequence[18,19] exit:attention-sequence[18,19] enter:chunk-text[19,33] enter:data[19,23] exit:data[19,23] enter:data[23,28] exit:data[23,28] enter:data[28,33] exit:data[28,33] exit:chunk-text[19,33] enter:attention-sequence[33,34] exit:attention-sequence[33,34] exit:emphasis[18,34] enter:data[34,35] exit:data[34,35] enter:data[35,40] exit:data[35,40] exit:chunk-text[13,40] exit:paragraph[13,40] end=40
```

## parses: tree

```
Root[0,40]
  children[0]: Definition[0,12] name="ref" value="ref" url[7,11]
  children[1]: Paragraph[13,40]
    children[0]: Text[13,18] value="[foo "
    children[1]: Emphasis[18,34]
      children[0]: Text[19,23] value="bar "
      children[1]: LinkReference[23,33] name="ref" value="ref"
        children: Text[24,27] value="baz"
    children[2]: Text[34,35] value="]"
    children[3]: LinkReference[35,40] name="ref" value="ref"
      children: Text[36,39] value="ref"
```

## prints {"mode":"beautify"}: code

```
[ref]: /uri

[foo *bar [baz][ref]*][ref]
```
