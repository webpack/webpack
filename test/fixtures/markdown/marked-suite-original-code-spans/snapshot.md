## tokenizes: tokens

```
enter:paragraph[0,38] enter:chunk-text[0,37] enter:code-text[0,11] enter:code-text-sequence[0,1] exit:code-text-sequence[0,1] enter:code-text-data[1,10] exit:code-text-data[1,10] enter:code-text-sequence[10,11] exit:code-text-sequence[10,11] exit:code-text[0,11] enter:data[11,33] exit:data[11,33] enter:code-text[33,37] enter:code-text-sequence[33,34] exit:code-text-sequence[33,34] enter:code-text-data[34,36] exit:code-text-data[34,36] enter:code-text-sequence[36,37] exit:code-text-sequence[36,37] exit:code-text[33,37] exit:chunk-text[0,37] exit:paragraph[0,38] enter:line-ending-blank[38,39] exit:line-ending-blank[38,39] enter:paragraph[39,112] enter:chunk-text[39,111] enter:data[39,74] exit:data[39,74] enter:html-text[74,95] exit:html-text[74,95] enter:data[95,104] exit:data[95,104] enter:html-text[104,111] exit:html-text[104,111] exit:chunk-text[39,111] exit:paragraph[39,112] enter:line-ending-blank[112,113] exit:line-ending-blank[112,113] enter:paragraph[113,166] enter:chunk-text[113,165] enter:data[113,132] exit:data[113,132] enter:code-text[132,149] enter:code-text-sequence[132,134] exit:code-text-sequence[132,134] enter:code-text-data[134,147] exit:code-text-data[134,147] enter:code-text-sequence[147,149] exit:code-text-sequence[147,149] exit:code-text[132,149] enter:data[149,165] exit:data[149,165] exit:chunk-text[113,165] exit:paragraph[113,166] enter:line-ending-blank[166,167] exit:line-ending-blank[166,167] end=167
```

## parses: tree

```
Root[0,167]
  children[0]: Paragraph[0,38]
    children[0]: InlineCode[0,11] value="<test a=\""
    children[1]: Text[11,33] value=" content of attribute "
    children[2]: InlineCode[33,37] value="\">"
  children[1]: Paragraph[39,112]
    children[0]: Text[39,74] value="Fix for backticks within HTML tag: "
    children[1]: Html[74,95] value="<span attr='`ticks`'>"
    children[2]: Text[95,104] value="like this"
    children[3]: Html[104,111] value="</span>"
  children[2]: Paragraph[113,166]
    children[0]: Text[113,132] value="Here's how you put "
    children[1]: InlineCode[132,149] value="`backticks`"
    children[2]: Text[149,165] value=" in a code span."
```

## prints {"mode":"beautify"}: code

```
`<test a="` content of attribute `">`

Fix for backticks within HTML tag: <span attr='`ticks`'>like this</span>

Here's how you put `` `backticks` `` in a code span.

```

## prints {"mode":"copy"}: code

```
`<test a="` content of attribute `">`

Fix for backticks within HTML tag: <span attr='`ticks`'>like this</span>

Here's how you put `` `backticks` `` in a code span.


```
