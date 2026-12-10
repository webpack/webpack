## tokenizes: tokens

```
enter:paragraph[0,25] enter:chunk-text[0,24] enter:strong[0,16] enter:attention-sequence[0,2] exit:attention-sequence[0,2] enter:chunk-text[2,14] enter:data[2,14] exit:data[2,14] exit:chunk-text[2,14] enter:attention-sequence[14,16] exit:attention-sequence[14,16] exit:strong[0,16] enter:data[16,21] exit:data[16,21] enter:emphasis[21,24] enter:attention-sequence[21,22] exit:attention-sequence[21,22] enter:chunk-text[22,23] enter:data[22,23] exit:data[22,23] exit:chunk-text[22,23] enter:attention-sequence[23,24] exit:attention-sequence[23,24] exit:emphasis[21,24] exit:chunk-text[0,24] exit:paragraph[0,25] end=25
```

## parses: tree

```
Root[0,25]
  children: Paragraph[0,25]
    children[0]: Text[0,21] value="** not strong ** and "
    children[1]: Emphasis[21,24]
      children: Text[22,23] value="a"
```

## prints {"mode":"minify"}: code

```
** not strong ** and *a*
```

## prints {"mode":"beautify"}: code

```
** not strong ** and *a*
```
