## tokenizes: tokens

```
enter:html-flow[0,19] exit:html-flow[0,19] enter:line-ending-blank[19,20] exit:line-ending-blank[19,20] enter:atx-heading[20,34] enter:atx-heading-sequence[20,21] exit:atx-heading-sequence[20,21] enter:atx-heading-text[22,33] enter:chunk-text[22,33] enter:data[22,33] exit:data[22,33] exit:chunk-text[22,33] exit:atx-heading-text[22,33] exit:atx-heading[20,34] enter:line-ending-blank[34,35] exit:line-ending-blank[34,35] enter:paragraph[35,87] enter:chunk-text[35,86] enter:data[35,86] exit:data[35,86] exit:chunk-text[35,86] exit:paragraph[35,87] end=87
```

## parses: tree

```
Root[0,87]
  children[0]: Html[0,19] value="<!-- something -->\n"
  children[1]: Heading[20,34] value=1
    children: Text[22,33] value="hello world"
  children[2]: Paragraph[35,87]
    children: Text[35,86] value="some content some content some content some content"
```

## prints {"mode":"beautify"}: code

```
<!-- something -->

# hello world

some content some content some content some content
```

## prints {"mode":"copy"}: code

```
<!-- something -->

# hello world

some content some content some content some content

```
