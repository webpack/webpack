## tokenizes: tokens

```
enter:paragraph[0,26] enter:chunk-text[0,25] enter:data[0,1] exit:data[0,1] enter:emphasis[1,6] enter:attention-sequence[1,2] exit:attention-sequence[1,2] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] enter:attention-sequence[5,6] exit:attention-sequence[5,6] exit:emphasis[1,6] enter:data[6,25] exit:data[6,25] exit:chunk-text[0,25] exit:paragraph[0,26] enter:line-ending-blank[26,27] exit:line-ending-blank[26,27] enter:paragraph[27,40] enter:chunk-text[27,40] enter:data[27,28] exit:data[27,28] enter:emphasis[28,33] enter:attention-sequence[28,29] exit:attention-sequence[28,29] enter:chunk-text[29,32] enter:data[29,32] exit:data[29,32] exit:chunk-text[29,32] enter:attention-sequence[32,33] exit:attention-sequence[32,33] exit:emphasis[28,33] enter:data[33,38] exit:data[33,38] enter:data[38,40] exit:data[38,40] exit:chunk-text[27,40] exit:paragraph[27,40] end=40
```

## parses: tree

```
Root[0,40]
  children[0]: Definition[0,26] name="*foo* bar" value="*foo* bar" url[13,17] title[19,24]
  children[1]: Paragraph[27,40]
    children: LinkReference[27,40] name="*foo* bar" value="*foo* bar"
      children[0]: Emphasis[28,33]
        children: Text[29,32] value="foo"
      children[1]: Text[33,37] value=" bar"
```

## prints {"mode":"beautify"}: code

```
[*foo* bar]: /url "title"

[*foo* bar][]
```
