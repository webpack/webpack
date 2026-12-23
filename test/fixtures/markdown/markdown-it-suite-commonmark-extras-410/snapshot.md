## tokenizes: tokens

```
enter:paragraph[0,7] enter:chunk-text[0,6] enter:emphasis[0,6] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,5] enter:data[1,2] exit:data[1,2] enter:data[2,5] exit:data[2,5] exit:chunk-text[1,5] enter:attention-sequence[5,6] exit:attention-sequence[5,6] exit:emphasis[0,6] exit:chunk-text[0,6] exit:paragraph[0,7] end=7
```

## parses: tree

```
Root[0,7]
  children: Paragraph[0,7]
    children: Emphasis[0,6]
      children[0]: Text[1,2] value="`"
      children[1]: Text[2,5] value="foo"
```

## prints {"mode":"beautify"}: code

```
*`foo*
```

## prints {"mode":"copy"}: code

```
*`foo*

```
