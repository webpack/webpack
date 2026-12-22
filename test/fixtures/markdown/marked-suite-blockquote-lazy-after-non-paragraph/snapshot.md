## tokenizes: tokens

```
enter:block-quote[0,12] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,11] enter:data[2,11] exit:data[2,11] exit:chunk-text[2,11] exit:block-quote[0,12] enter:paragraph[12,23] enter:chunk-text[12,22] enter:data[12,22] exit:data[12,22] exit:chunk-text[12,22] exit:paragraph[12,23] enter:line-ending-blank[23,24] exit:line-ending-blank[23,24] enter:block-quote[24,47] enter:block-quote-prefix[24,26] exit:block-quote-prefix[24,26] enter:chunk-text[26,40] enter:data[26,40] exit:data[26,40] exit:chunk-text[26,40] enter:block-quote-prefix[41,43] exit:block-quote-prefix[41,43] enter:chunk-text[43,46] enter:data[43,46] exit:data[43,46] exit:chunk-text[43,46] exit:block-quote[24,47] enter:paragraph[47,58] enter:chunk-text[47,57] enter:data[47,57] exit:data[47,57] exit:chunk-text[47,57] exit:paragraph[47,58] enter:line-ending-blank[58,59] exit:line-ending-blank[58,59] enter:block-quote[59,65] enter:block-quote-prefix[59,61] exit:block-quote-prefix[59,61] enter:chunk-text[61,64] enter:data[61,64] exit:data[61,64] exit:chunk-text[61,64] exit:block-quote[59,65] enter:paragraph[65,76] enter:chunk-text[65,75] enter:data[65,75] exit:data[65,75] exit:chunk-text[65,75] exit:paragraph[65,76] enter:line-ending-blank[76,77] exit:line-ending-blank[76,77] enter:block-quote[77,85] enter:block-quote-prefix[77,79] exit:block-quote-prefix[77,79] enter:chunk-text[79,84] enter:data[79,84] exit:data[79,84] exit:chunk-text[79,84] exit:block-quote[77,85] enter:paragraph[85,96] enter:chunk-text[85,95] enter:data[85,95] exit:data[85,95] exit:chunk-text[85,95] exit:paragraph[85,96] enter:line-ending-blank[96,97] exit:line-ending-blank[96,97] enter:block-quote[97,116] enter:block-quote-prefix[97,99] exit:block-quote-prefix[97,99] enter:chunk-text[99,115] enter:data[99,115] exit:data[99,115] exit:chunk-text[99,115] exit:block-quote[97,116] enter:paragraph[116,127] enter:chunk-text[116,126] enter:data[116,126] exit:data[116,126] exit:chunk-text[116,126] exit:paragraph[116,127] end=127
```

## parses: tree

```
Root[0,127]
  children[0]: Blockquote[0,12]
    children: Heading[2,12] value=1
      children: Text[4,11] value="heading"
  children[1]: Paragraph[12,23]
    children: Text[12,22] value="not quoted"
  children[2]: Blockquote[24,47]
    children: Heading[26,47] value=2 setext
      children: Text[26,40] value="setext heading"
  children[3]: Paragraph[47,58]
    children: Text[47,57] value="not quoted"
  children[4]: Blockquote[59,65]
    children: ThematicBreak[61,65]
  children[5]: Paragraph[65,76]
    children: Text[65,75] value="not quoted"
  children[6]: Blockquote[77,85]
    children: Html[79,85] value="<div>\n"
  children[7]: Paragraph[85,96]
    children: Text[85,95] value="not quoted"
  children[8]: Blockquote[97,116]
    children: Html[99,116] value="<!-- comment -->\n"
  children[9]: Paragraph[116,127]
    children: Text[116,126] value="not quoted"
```

## prints {"mode":"beautify"}: code

```
> # heading

not quoted

> setext heading
> ---

not quoted

> ***

not quoted

> <div>

not quoted

> <!-- comment -->

not quoted

```

## prints {"mode":"copy"}: code

```
> # heading
not quoted

> setext heading
> ---
not quoted

> ***
not quoted

> <div>
not quoted

> <!-- comment -->
not quoted

```
