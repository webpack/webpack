## tokenizes: tokens

```
enter:paragraph[0,30] enter:chunk-text[0,29] enter:code-text[0,29] enter:code-text-sequence[0,5] exit:code-text-sequence[0,5] enter:code-text-data[5,24] exit:code-text-data[5,24] enter:code-text-sequence[24,29] exit:code-text-sequence[24,29] exit:code-text[0,29] exit:chunk-text[0,29] exit:paragraph[0,30] enter:line-ending-blank[30,31] exit:line-ending-blank[30,31] enter:paragraph[31,39] enter:chunk-text[31,38] enter:code-text[31,38] enter:code-text-sequence[31,33] exit:code-text-sequence[31,33] enter:code-text-data[33,36] exit:code-text-data[33,36] enter:code-text-sequence[36,38] exit:code-text-sequence[36,38] exit:code-text[31,38] exit:chunk-text[31,38] exit:paragraph[31,39] enter:line-ending-blank[39,40] exit:line-ending-blank[39,40] enter:paragraph[40,82] enter:chunk-text[40,81] enter:code-text[40,81] enter:code-text-sequence[40,42] exit:code-text-sequence[40,42] enter:code-text-data[42,79] exit:code-text-data[42,79] enter:code-text-sequence[79,81] exit:code-text-sequence[79,81] exit:code-text[40,81] exit:chunk-text[40,81] exit:paragraph[40,82] enter:line-ending-blank[82,83] exit:line-ending-blank[82,83] enter:paragraph[83,139] enter:chunk-text[83,138] enter:data[83,127] exit:data[83,127] enter:code-text[127,138] enter:code-text-sequence[127,129] exit:code-text-sequence[127,129] enter:code-text-data[129,136] exit:code-text-data[129,136] enter:code-text-sequence[136,138] exit:code-text-sequence[136,138] exit:code-text[127,138] exit:chunk-text[83,138] exit:paragraph[83,139] enter:line-ending-blank[139,140] exit:line-ending-blank[139,140] enter:paragraph[140,176] enter:chunk-text[140,176] enter:data[140,161] exit:data[140,161] enter:code-text[161,170] enter:code-text-sequence[161,162] exit:code-text-sequence[161,162] enter:code-text-data[162,169] exit:code-text-data[162,169] enter:code-text-sequence[169,170] exit:code-text-sequence[169,170] exit:code-text[161,170] enter:data[170,176] exit:data[170,176] exit:chunk-text[140,176] exit:paragraph[140,176] end=176
```

## parses: tree

````
Root[0,176]
  children[0]: Paragraph[0,30]
    children: InlineCode[0,29] value="hi ther `` ok ```"
  children[1]: Paragraph[31,39]
    children: InlineCode[31,38] value="`"
  children[2]: Paragraph[40,82]
    children: InlineCode[40,81] value="There is a literal backtick (`) here."
  children[3]: Paragraph[83,139]
    children[0]: Text[83,127] value="A backtick-delimited string in a code span: "
    children[1]: InlineCode[127,138] value="`foo`"
  children[4]: Paragraph[140,176]
    children[0]: Text[140,161] value="Please don't use any "
    children[1]: InlineCode[161,170] value="<blink>"
    children[2]: Text[170,176] value=" tags."
````

## prints {"mode":"beautify"}: code

`````
```` hi ther `` ok ``` ````

`` ` ``

``There is a literal backtick (`) here.``

A backtick-delimited string in a code span: `` `foo` ``

Please don't use any `<blink>` tags.
`````

## prints {"mode":"copy"}: code

``````
````` hi ther `` ok ``` `````

`` ` ``

``There is a literal backtick (`) here.``

A backtick-delimited string in a code span: `` `foo` ``

Please don't use any `<blink>` tags.
``````
