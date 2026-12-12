## tokenizes: tokens

```
enter:paragraph[0,15] enter:chunk-text[0,14] enter:data[0,14] exit:data[0,14] exit:chunk-text[0,14] exit:paragraph[0,15] enter:block-quote[15,48] enter:block-quote-prefix[15,17] exit:block-quote-prefix[15,17] enter:chunk-text[17,47] enter:data[17,47] exit:data[17,47] exit:chunk-text[17,47] exit:block-quote[15,48] enter:line-ending-blank[48,49] exit:line-ending-blank[48,49] enter:paragraph[49,60] enter:chunk-text[49,59] enter:data[49,59] exit:data[49,59] exit:chunk-text[49,59] exit:paragraph[49,60] enter:block-quote[60,114] enter:block-quote-prefix[60,62] exit:block-quote-prefix[60,62] enter:chunk-text[62,113] enter:data[62,113] exit:data[62,113] exit:chunk-text[62,113] exit:block-quote[60,114] enter:line-ending-blank[114,115] exit:line-ending-blank[114,115] enter:paragraph[115,132] enter:chunk-text[115,131] enter:data[115,116] exit:data[115,116] enter:data[116,131] exit:data[116,131] exit:chunk-text[115,131] exit:paragraph[115,132] enter:block-quote[132,282] enter:block-quote-prefix[132,134] exit:block-quote-prefix[132,134] enter:chunk-text[134,166] enter:data[134,166] exit:data[134,166] exit:chunk-text[134,166] enter:line-ending-blank[167,168] exit:line-ending-blank[167,168] enter:block-quote-prefix[168,170] exit:block-quote-prefix[168,170] enter:chunk-text[170,210] enter:data[170,210] exit:data[170,210] exit:chunk-text[170,210] enter:block-quote-prefix[211,213] exit:block-quote-prefix[211,213] enter:chunk-text[213,281] enter:data[213,281] exit:data[213,281] exit:chunk-text[213,281] exit:block-quote[132,282] end=282
```

## parses: tree

```
Root[0,282]
  children[0]: Paragraph[0,15]
    children: Text[0,14] value="This paragraph"
  children[1]: Blockquote[15,48]
    children: Paragraph[17,48]
      children: Text[17,47] value="is interrupted by block quote."
  children[2]: Paragraph[49,60]
    children: Text[49,59] value="[This link"
  children[3]: Blockquote[60,114]
    children: Paragraph[62,114]
      children: Text[62,113] value="is interrupted by block quote.](http://example.com)"
  children[4]: Paragraph[115,132]
    children: Text[115,131] value="[[This wiki link"
  children[5]: Blockquote[132,167]
    children: Paragraph[134,167]
      children: Text[134,166] value="is interrupted by block quote.]]"
  children[6]: Blockquote[168,282]
    children: Paragraph[170,282]
      children[0]: Text[170,210] value="This is a block quote and this paragraph"
      children[1]: Text[210,211] value="\n"
      children[2]: Text[217,281] value="> is interrupted neither by block quote nor indented code block."
```

## prints {"mode":"beautify"}: code

```
This paragraph

> is interrupted by block quote.

[This link

> is interrupted by block quote.](http://example.com)

[[This wiki link

> is interrupted by block quote.]]

> This is a block quote and this paragraph
> \> is interrupted neither by block quote nor indented code block\.
```

## prints {"mode":"copy"}: code

```
This paragraph
> is interrupted by block quote.

[This link
> is interrupted by block quote.](http://example.com)

[[This wiki link
> is interrupted by block quote.]]

> This is a block quote and this paragraph
>     > is interrupted neither by block quote nor indented code block.

```
