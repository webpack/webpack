## tokenizes: tokens

```
enter:paragraph[0,14] enter:chunk-text[0,13] enter:data[0,8] exit:data[0,8] enter:data[8,13] exit:data[8,13] exit:chunk-text[0,13] exit:paragraph[0,14] enter:line-ending-blank[14,15] exit:line-ending-blank[14,15] enter:paragraph[15,58] enter:chunk-text[15,57] enter:data[15,35] exit:data[15,35] enter:strong[35,43] enter:attention-sequence[35,37] exit:attention-sequence[35,37] enter:chunk-text[37,41] enter:data[37,41] exit:data[37,41] exit:chunk-text[37,41] enter:attention-sequence[41,43] exit:attention-sequence[41,43] exit:strong[35,43] enter:data[43,48] exit:data[43,48] enter:emphasis[48,56] enter:attention-sequence[48,49] exit:attention-sequence[48,49] enter:chunk-text[49,55] enter:data[49,55] exit:data[49,55] exit:chunk-text[49,55] enter:attention-sequence[55,56] exit:attention-sequence[55,56] exit:emphasis[48,56] enter:data[56,57] exit:data[56,57] exit:chunk-text[15,57] exit:paragraph[15,58] end=58
```

## parses: tree

```
Root[0,58]
  children[0]: Paragraph[0,14]
    children: Text[0,13] value="See note[^1]."
  children[1]: Paragraph[15,58]
    children[0]: Text[15,35] value="[^1]: Footnote with "
    children[1]: Strong[35,43]
      children: Text[37,41] value="bold"
    children[2]: Text[43,48] value=" and "
    children[3]: Emphasis[48,56]
      children: Text[49,55] value="italic"
    children[4]: Text[56,57] value="."
```

## prints {"mode":"beautify"}: code

```
See note[^1].

[^1]: Footnote with **bold** and *italic*.
```

## prints {"mode":"copy"}: code

```
See note[^1].

[^1]: Footnote with **bold** and *italic*.

```
