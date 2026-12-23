## tokenizes: tokens

```
enter:paragraph[0,93] enter:chunk-text[0,92] enter:strong[0,23] enter:attention-sequence[0,2] exit:attention-sequence[0,2] enter:chunk-text[2,21] enter:data[2,21] exit:data[2,21] exit:chunk-text[2,21] enter:attention-sequence[21,23] exit:attention-sequence[21,23] exit:strong[0,23] enter:data[23,24] exit:data[23,24] enter:strong[24,46] enter:attention-sequence[24,26] exit:attention-sequence[24,26] enter:chunk-text[26,44] enter:data[26,44] exit:data[26,44] exit:chunk-text[26,44] enter:attention-sequence[44,46] exit:attention-sequence[44,46] exit:strong[24,46] enter:data[46,47] exit:data[46,47] enter:strong[47,68] enter:attention-sequence[47,49] exit:attention-sequence[47,49] enter:chunk-text[49,66] enter:data[49,66] exit:data[49,66] exit:chunk-text[49,66] enter:attention-sequence[66,68] exit:attention-sequence[66,68] exit:strong[47,68] enter:data[68,69] exit:data[68,69] enter:strong[69,92] enter:attention-sequence[69,71] exit:attention-sequence[69,71] enter:chunk-text[71,90] enter:data[71,90] exit:data[71,90] exit:chunk-text[71,90] enter:attention-sequence[90,92] exit:attention-sequence[90,92] exit:strong[69,92] exit:chunk-text[0,92] exit:paragraph[0,93] end=93
```

## parses: tree

```
Root[0,93]
  children: Paragraph[0,93]
    children[0]: Strong[0,23] underscore
      children: Text[2,21] value="http://test.com/~/a"
    children[1]: Text[23,24] value="\n"
    children[2]: Strong[24,46] underscore
      children: Text[26,44] value="http://test.com/~/"
    children[3]: Text[46,47] value="\n"
    children[4]: Strong[47,68] underscore
      children: Text[49,66] value="http://test.com/~"
    children[5]: Text[68,69] value="\n"
    children[6]: Strong[69,92] underscore
      children: Text[71,90] value="http://test.com/a/~"
```

## prints {"mode":"beautify"}: code

```
__http://test.com/~/a__
__http://test.com/~/__
__http://test.com/~__
__http://test.com/a/~__
```

## prints {"mode":"copy"}: code

```
__http://test.com/~/a__
__http://test.com/~/__
__http://test.com/~__
__http://test.com/a/~__

```
