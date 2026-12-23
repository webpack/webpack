## tokenizes: tokens

```
enter:html-flow[0,16] exit:html-flow[0,16] enter:paragraph[16,20] enter:chunk-text[16,19] enter:emphasis[16,19] enter:attention-sequence[16,17] exit:attention-sequence[16,17] enter:chunk-text[17,18] enter:data[17,18] exit:data[17,18] exit:chunk-text[17,18] enter:attention-sequence[18,19] exit:attention-sequence[18,19] exit:emphasis[16,19] exit:chunk-text[16,19] exit:paragraph[16,20] enter:line-ending-blank[20,21] exit:line-ending-blank[20,21] enter:paragraph[21,55] enter:chunk-text[21,54] enter:data[21,31] exit:data[21,31] enter:html-text[31,46] exit:html-text[31,46] enter:data[46,54] exit:data[46,54] exit:chunk-text[21,54] exit:paragraph[21,55] end=55
```

## parses: tree

```
Root[0,55]
  children[0]: Html[0,16] value="<!doctype html>\n"
  children[1]: Paragraph[16,20]
    children: Emphasis[16,19]
      children: Text[17,18] value="a"
  children[2]: Paragraph[21,55]
    children[0]: Text[21,31] value="Text with "
    children[1]: Html[31,46] value="<!doctype html>"
    children[2]: Text[46,54] value=" inline."
```

## prints {"mode":"beautify"}: code

```
<!doctype html>

*a*

Text with <!doctype html> inline.

```

## prints {"mode":"copy"}: code

```
<!doctype html>
*a*

Text with <!doctype html> inline.

```
