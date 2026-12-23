## tokenizes: tokens

```
enter:paragraph[0,9] enter:chunk-text[0,8] enter:data[0,8] exit:data[0,8] exit:chunk-text[0,8] exit:paragraph[0,9] enter:line-ending-blank[9,10] exit:line-ending-blank[9,10] enter:paragraph[10,16] enter:chunk-text[10,15] enter:strong[10,15] enter:attention-sequence[10,12] exit:attention-sequence[10,12] enter:chunk-text[12,13] enter:data[12,13] exit:data[12,13] exit:chunk-text[12,13] enter:attention-sequence[13,15] exit:attention-sequence[13,15] exit:strong[10,15] exit:chunk-text[10,15] exit:paragraph[10,16] end=16
```

## parses: tree

```
Root[0,16]
  children[0]: Paragraph[0,9]
    children: Text[0,8] value="~~*_**__"
  children[1]: Paragraph[10,16]
    children: Strong[10,15] underscore
      children: Text[12,13] value="a"
```

## prints {"mode":"beautify"}: code

```
~~*_**__

__a__
```

## prints {"mode":"copy"}: code

```
~~*_**__

__a__

```
