## tokenizes: tokens

```
enter:paragraph[0,19] enter:chunk-text[0,18] enter:data[0,1] exit:data[0,1] enter:strong[1,18] enter:attention-sequence[1,3] exit:attention-sequence[1,3] enter:chunk-text[3,16] enter:data[3,7] exit:data[3,7] enter:emphasis[7,16] enter:attention-sequence[7,8] exit:attention-sequence[7,8] enter:chunk-text[8,15] enter:data[8,15] exit:data[8,15] exit:chunk-text[8,15] enter:attention-sequence[15,16] exit:attention-sequence[15,16] exit:emphasis[7,16] exit:chunk-text[3,16] enter:attention-sequence[16,18] exit:attention-sequence[16,18] exit:strong[1,18] exit:chunk-text[0,18] exit:paragraph[0,19] end=19
```

## parses: tree

```
Root[0,19]
  children: Paragraph[0,19]
    children[0]: Text[0,1] value="*"
    children[1]: Strong[1,18]
      children[0]: Text[3,7] value="foo "
      children[1]: Emphasis[7,16]
        children: Text[8,15] value="bar baz"
```

## prints {"mode":"beautify"}: code

```
***foo *bar baz***
```

## prints {"mode":"copy"}: code

```
***foo *bar baz***

```
