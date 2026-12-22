## tokenizes: tokens

```
enter:paragraph[0,19] enter:chunk-text[0,18] enter:data[0,4] exit:data[0,4] enter:html-text[4,18] exit:html-text[4,18] exit:chunk-text[0,18] exit:paragraph[0,19] enter:line-ending-blank[19,20] exit:line-ending-blank[19,20] enter:paragraph[20,40] enter:chunk-text[20,39] enter:data[20,24] exit:data[20,24] enter:html-text[24,39] exit:html-text[24,39] exit:chunk-text[20,39] exit:paragraph[20,40] enter:line-ending-blank[40,41] exit:line-ending-blank[40,41] enter:paragraph[41,54] enter:chunk-text[41,53] enter:data[41,45] exit:data[41,45] enter:html-text[45,53] exit:html-text[45,53] exit:chunk-text[41,53] exit:paragraph[41,54] enter:line-ending-blank[54,55] exit:line-ending-blank[54,55] enter:paragraph[55,82] enter:chunk-text[55,81] enter:data[55,59] exit:data[55,59] enter:html-text[59,72] exit:html-text[59,72] enter:data[72,81] exit:data[72,81] exit:chunk-text[55,81] exit:paragraph[55,82] end=82
```

## parses: tree

```
Root[0,82]
  children[0]: Paragraph[0,19]
    children[0]: Text[0,4] value="foo "
    children[1]: Html[4,18] value="<!-- test --->"
  children[1]: Paragraph[20,40]
    children[0]: Text[20,24] value="foo "
    children[1]: Html[24,39] value="<!-- test ---->"
  children[2]: Paragraph[41,54]
    children[0]: Text[41,45] value="foo "
    children[1]: Html[45,53] value="<!----->"
  children[3]: Paragraph[55,82]
    children[0]: Text[55,59] value="foo "
    children[1]: Html[59,72] value="<!-- test -->"
    children[2]: Text[72,81] value=" more -->"
```

## prints {"mode":"beautify"}: code

```
foo <!-- test --->

foo <!-- test ---->

foo <!----->

foo <!-- test --> more -->

```
