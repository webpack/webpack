## tokenizes: tokens

```
enter:paragraph[0,14] enter:chunk-text[0,13] enter:link[0,13] enter:label-link[0,10] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,9] enter:chunk-text[1,9] enter:data[1,3] exit:data[1,3] enter:data[3,6] exit:data[3,6] enter:data[6,9] exit:data[6,9] exit:chunk-text[1,9] exit:label-text[1,9] enter:label-marker[9,10] exit:label-marker[9,10] exit:label-link[0,10] enter:resource[10,13] enter:resource-destination[11,12] exit:resource-destination[11,12] exit:resource[10,13] exit:link[0,13] exit:chunk-text[0,13] exit:paragraph[0,14] enter:line-ending-blank[14,15] exit:line-ending-blank[14,15] enter:paragraph[15,23] enter:chunk-text[15,22] enter:data[15,22] exit:data[15,22] exit:chunk-text[15,22] exit:paragraph[15,23] enter:line-ending-blank[23,24] exit:line-ending-blank[23,24] enter:block-quote[24,42] enter:block-quote-prefix[24,26] exit:block-quote-prefix[24,26] enter:chunk-text[26,28] enter:data[26,28] exit:data[26,28] exit:chunk-text[26,28] enter:block-quote-prefix[29,31] exit:block-quote-prefix[29,31] enter:chunk-text[31,41] enter:link[31,37] enter:label-link[31,34] enter:label-marker[31,32] exit:label-marker[31,32] enter:label-text[32,33] enter:chunk-text[32,33] enter:data[32,33] exit:data[32,33] exit:chunk-text[32,33] exit:label-text[32,33] enter:label-marker[33,34] exit:label-marker[33,34] exit:label-link[31,34] enter:resource[34,37] enter:resource-destination[35,36] exit:resource-destination[35,36] exit:resource[34,37] exit:link[31,37] enter:data[37,41] exit:data[37,41] exit:chunk-text[31,41] exit:block-quote[24,42] enter:line-ending-blank[42,43] exit:line-ending-blank[42,43] enter:paragraph[43,59] enter:chunk-text[43,58] enter:link[43,58] enter:label-link[43,55] enter:label-marker[43,44] exit:label-marker[43,44] enter:label-text[44,54] enter:chunk-text[44,54] enter:data[44,46] exit:data[44,46] enter:code-text[46,54] enter:code-text-sequence[46,47] exit:code-text-sequence[46,47] enter:code-text-data[47,53] exit:code-text-data[47,53] enter:code-text-sequence[53,54] exit:code-text-sequence[53,54] exit:code-text[46,54] exit:chunk-text[44,54] exit:label-text[44,54] enter:label-marker[54,55] exit:label-marker[54,55] exit:label-link[43,55] enter:resource[55,58] enter:resource-destination[56,57] exit:resource-destination[56,57] exit:resource[55,58] exit:link[43,58] exit:chunk-text[43,58] exit:paragraph[43,59] enter:line-ending-blank[59,60] exit:line-ending-blank[59,60] enter:paragraph[60,80] enter:chunk-text[60,79] enter:link[60,79] enter:label-link[60,76] enter:label-marker[60,61] exit:label-marker[60,61] enter:label-text[61,75] enter:chunk-text[61,75] enter:label-image[61,75] enter:label-marker[61,62] exit:label-marker[61,62] enter:label-link[62,72] enter:label-marker[62,63] exit:label-marker[62,63] enter:label-text[63,71] enter:chunk-text[63,71] enter:data[63,65] exit:data[63,65] enter:link[65,71] enter:label-link[65,68] enter:label-marker[65,66] exit:label-marker[65,66] enter:label-text[66,67] enter:chunk-text[66,67] enter:data[66,67] exit:data[66,67] exit:chunk-text[66,67] exit:label-text[66,67] enter:label-marker[67,68] exit:label-marker[67,68] exit:label-link[65,68] enter:resource[68,71] enter:resource-destination[69,70] exit:resource-destination[69,70] exit:resource[68,71] exit:link[65,71] exit:chunk-text[63,71] exit:label-text[63,71] enter:label-marker[71,72] exit:label-marker[71,72] exit:label-link[62,72] enter:resource[72,75] enter:resource-destination[73,74] exit:resource-destination[73,74] exit:resource[72,75] exit:label-image[61,75] exit:chunk-text[61,75] exit:label-text[61,75] enter:label-marker[75,76] exit:label-marker[75,76] exit:label-link[60,76] enter:resource[76,79] enter:resource-destination[77,78] exit:resource-destination[77,78] exit:resource[76,79] exit:link[60,79] exit:chunk-text[60,79] exit:paragraph[60,80] enter:line-ending-blank[80,81] exit:line-ending-blank[80,81] enter:paragraph[81,108] enter:chunk-text[81,107] enter:link[81,107] enter:label-link[81,104] enter:label-marker[81,82] exit:label-marker[81,82] enter:label-text[82,103] enter:chunk-text[82,103] enter:autolink[82,103] enter:autolink-protocol[83,102] exit:autolink-protocol[83,102] exit:autolink[82,103] exit:chunk-text[82,103] exit:label-text[82,103] enter:label-marker[103,104] exit:label-marker[103,104] exit:label-link[81,104] enter:resource[104,107] enter:resource-destination[105,106] exit:resource-destination[105,106] exit:resource[104,107] exit:link[81,107] exit:chunk-text[81,107] exit:paragraph[81,108] end=108
```

## parses: tree

```
Root[0,108]
  children[0]: Paragraph[0,14]
    children[0]: Text[0,3] value="[a "
    children[1]: LinkReference[3,9] name="x" value="x"
      children: Text[4,5] value="b"
    children[2]: Text[9,13] value="](d)"
  children[1]: Definition[15,23] name="x" value="x" url[20,22]
  children[2]: Blockquote[24,42]
    children: Paragraph[26,42]
      children[0]: Text[26,28] value="[a"
      children[1]: Text[28,29] value="\n"
      children[2]: Link[31,37] url[35,36]
        children: Text[32,33] value="b"
      children[3]: Text[37,41] value="](d)"
  children[3]: Paragraph[43,59]
    children: Link[43,58] url[56,57]
      children[0]: Text[44,46] value="a "
      children[1]: InlineCode[46,54] value="[b](c)"
  children[4]: Paragraph[60,80]
    children[0]: Text[60,61] value="["
    children[1]: Image[61,75] url[73,74]
      children[0]: Text[63,65] value="a "
      children[1]: Link[65,71] url[69,70]
        children: Text[66,67] value="b"
    children[2]: Text[75,79] value="](e)"
  children[5]: Paragraph[81,108]
    children: Link[81,107] url[105,106]
      children: Link[82,103] autolink url[83,102]
        children: Text[83,102] value="https://example.com"
```

## prints {"mode":"beautify"}: code

```
[a [b][x]](d)

[x]: /c

> [a
> [b](c)](d)

[a `[b](c)`](d)

[![a [b](c)](d)](e)

[<https://example.com>](d)
```

## prints {"mode":"copy"}: code

```
[a [b][x]](d)

[x]: /c

> [a
> [b](c)](d)

[a `[b](c)`](d)

[![a [b](c)](d)](e)

[<https://example.com>](d)

```
