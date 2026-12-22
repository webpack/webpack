## tokenizes: tokens

```
enter:paragraph[0,20] enter:chunk-text[0,19] enter:data[0,3] exit:data[0,3] enter:emphasis[3,19] enter:attention-sequence[3,4] exit:attention-sequence[3,4] enter:chunk-text[4,18] enter:data[4,8] exit:data[4,8] enter:emphasis[8,13] enter:attention-sequence[8,9] exit:attention-sequence[8,9] enter:chunk-text[9,12] enter:data[9,12] exit:data[9,12] exit:chunk-text[9,12] enter:attention-sequence[12,13] exit:attention-sequence[12,13] exit:emphasis[8,13] enter:data[13,18] exit:data[13,18] exit:chunk-text[4,18] enter:attention-sequence[18,19] exit:attention-sequence[18,19] exit:emphasis[3,19] exit:chunk-text[0,19] exit:paragraph[0,20] end=20
```

## parses: tree

```
Root[0,20]
  children: Paragraph[0,20]
    children[0]: Text[0,3] value="foo"
    children[1]: Emphasis[3,19]
      children[0]: Text[4,8] value="bar "
      children[1]: Emphasis[8,13]
        children: Text[9,12] value="baz"
      children[2]: Text[13,18] value="* qux"
```

## prints {"mode":"beautify"}: code

```
foo*bar *baz** qux*
```

## prints {"mode":"copy"}: code

```
foo*bar *baz** qux*

```
