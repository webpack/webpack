## tokenizes: tokens

```
enter:paragraph[0,9] enter:chunk-text[0,8] enter:data[0,8] exit:data[0,8] exit:chunk-text[0,8] exit:paragraph[0,9] enter:line-ending-blank[9,10] exit:line-ending-blank[9,10] enter:paragraph[10,19] enter:chunk-text[10,18] enter:data[10,18] exit:data[10,18] exit:chunk-text[10,18] exit:paragraph[10,19] enter:line-ending-blank[19,20] exit:line-ending-blank[19,20] enter:paragraph[20,34] enter:chunk-text[20,33] enter:emphasis[20,33] enter:attention-sequence[20,21] exit:attention-sequence[20,21] enter:chunk-text[21,32] enter:data[21,32] exit:data[21,32] exit:chunk-text[21,32] enter:attention-sequence[32,33] exit:attention-sequence[32,33] exit:emphasis[20,33] exit:chunk-text[20,33] exit:paragraph[20,34] end=34
```

## parses: tree

```
Root[0,34]
  children[0]: Paragraph[0,9]
    children: Text[0,8] value="foo_bar_"
  children[1]: Paragraph[10,19]
    children: Text[10,18] value="_foo_bar"
  children[2]: Paragraph[20,34]
    children: Emphasis[20,33] underscore
      children: Text[21,32] value="foo_bar_baz"
```

## prints {"mode":"beautify"}: code

```
foo_bar_

_foo_bar

_foo_bar_baz_
```

## prints {"mode":"copy"}: code

```
foo_bar_

_foo_bar

_foo_bar_baz_

```
