## tokenizes: tokens

```
enter:html-flow[0,28] exit:html-flow[0,28] enter:line-ending-blank[28,29] exit:line-ending-blank[28,29] enter:atx-heading[29,37] enter:atx-heading-sequence[29,30] exit:atx-heading-sequence[29,30] enter:atx-heading-text[31,36] enter:chunk-text[31,36] enter:data[31,36] exit:data[31,36] exit:chunk-text[31,36] exit:atx-heading-text[31,36] exit:atx-heading[29,37] enter:line-ending-blank[37,38] exit:line-ending-blank[37,38] enter:html-flow[38,54] exit:html-flow[38,54] enter:paragraph[54,65] enter:chunk-text[54,64] enter:emphasis[54,64] enter:attention-sequence[54,55] exit:attention-sequence[54,55] enter:chunk-text[55,63] enter:data[55,63] exit:data[55,63] exit:chunk-text[55,63] enter:attention-sequence[63,64] exit:attention-sequence[63,64] exit:emphasis[54,64] exit:chunk-text[54,64] exit:paragraph[54,65] end=65
```

## parses: tree

```
Root[0,65]
  children[0]: Html[0,28] value="<script>\nalert(1)\n</SCRIPT>\n"
  children[1]: Heading[29,37] value=1
    children: Text[31,36] value="Title"
  children[2]: Html[38,54] value="<PrE>text</pRe>\n"
  children[3]: Paragraph[54,65]
    children: Emphasis[54,64]
      children: Text[55,63] value="emphasis"
```

## prints {"mode":"beautify"}: code

```
<script>
alert(1)
</SCRIPT>

# Title

<PrE>text</pRe>

*emphasis*

```

## prints {"mode":"copy"}: code

```
<script>
alert(1)
</SCRIPT>

# Title

<PrE>text</pRe>
*emphasis*

```
