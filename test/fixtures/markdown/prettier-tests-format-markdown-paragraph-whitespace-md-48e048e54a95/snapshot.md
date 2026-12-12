## tokenizes: tokens

```
enter:html-flow[0,38] exit:html-flow[0,38] enter:line-ending-blank[38,39] exit:line-ending-blank[38,39] enter:paragraph[39,143] enter:chunk-text[39,142] enter:data[39,142] exit:data[39,142] exit:chunk-text[39,142] exit:paragraph[39,143] enter:line-ending-blank[143,144] exit:line-ending-blank[143,144] enter:html-flow[144,178] exit:html-flow[144,178] enter:line-ending-blank[178,179] exit:line-ending-blank[178,179] enter:paragraph[179,283] enter:chunk-text[179,282] enter:data[179,282] exit:data[179,282] exit:chunk-text[179,282] exit:paragraph[179,283] end=283
```

## parses: tree

```
Root[0,283]
  children[0]: Html[0,38] value="<!-- 0xA0 non-breaking whitespace -->\n"
  children[1]: Paragraph[39,143]
    children: Text[39,142] value="keep these words together keep these words together keep these words together keep these words together"
  children[2]: Html[144,178] value="<!-- 0x20 standard whitespace -->\n"
  children[3]: Paragraph[179,283]
    children: Text[179,282] value="keep these words together keep these words together keep these words together keep these words together"
```

## prints {"mode":"beautify"}: code

```
<!-- 0xA0 non-breaking whitespace -->

keep these words together keep these words together keep these words together keep these words together

<!-- 0x20 standard whitespace -->

keep these words together keep these words together keep these words together keep these words together
```

## prints {"mode":"copy"}: code

```
<!-- 0xA0 non-breaking whitespace -->

keep these words together keep these words together keep these words together keep these words together

<!-- 0x20 standard whitespace -->

keep these words together keep these words together keep these words together keep these words together

```
