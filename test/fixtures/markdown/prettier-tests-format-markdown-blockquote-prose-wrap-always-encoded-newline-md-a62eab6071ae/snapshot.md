## tokenizes: tokens

```
enter:block-quote[0,81] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,11] enter:data[2,11] exit:data[2,11] exit:chunk-text[2,11] enter:block-quote-prefix[12,14] exit:block-quote-prefix[12,14] enter:chunk-text[14,20] enter:data[14,20] exit:data[14,20] exit:chunk-text[14,20] enter:line-ending-blank[21,22] exit:line-ending-blank[21,22] enter:block-quote-prefix[22,24] exit:block-quote-prefix[22,24] enter:chunk-text[24,33] enter:data[24,33] exit:data[24,33] exit:chunk-text[24,33] enter:block-quote-prefix[34,36] exit:block-quote-prefix[34,36] enter:chunk-text[36,43] enter:data[36,43] exit:data[36,43] exit:chunk-text[36,43] enter:line-ending-blank[44,45] exit:line-ending-blank[44,45] enter:block-quote-prefix[45,47] exit:block-quote-prefix[45,47] enter:chunk-text[47,60] enter:data[47,60] exit:data[47,60] exit:chunk-text[47,60] enter:block-quote-prefix[61,63] exit:block-quote-prefix[61,63] enter:chunk-text[63,67] enter:character-escape[63,65] exit:character-escape[63,65] enter:data[65,67] exit:data[65,67] exit:chunk-text[63,67] enter:line-ending-blank[68,69] exit:line-ending-blank[68,69] enter:block-quote-prefix[69,71] exit:block-quote-prefix[69,71] enter:chunk-text[71,80] enter:data[71,80] exit:data[71,80] exit:chunk-text[71,80] exit:block-quote[0,81] enter:code-indented[81,89] exit:code-indented[81,89] enter:line-ending-blank[89,90] exit:line-ending-blank[89,90] enter:block-quote[90,164] enter:block-quote-prefix[90,92] exit:block-quote-prefix[90,92] enter:chunk-text[92,105] enter:data[92,105] exit:data[92,105] exit:chunk-text[92,105] enter:block-quote-prefix[106,108] exit:block-quote-prefix[106,108] enter:chunk-text[108,112] enter:character-escape[108,110] exit:character-escape[108,110] enter:data[110,112] exit:data[110,112] exit:chunk-text[108,112] enter:line-ending-blank[113,114] exit:line-ending-blank[113,114] enter:block-quote-prefix[114,116] exit:block-quote-prefix[114,116] enter:chunk-text[116,130] enter:data[116,118] exit:data[116,118] enter:character-escape[118,120] exit:character-escape[118,120] enter:data[120,130] exit:data[120,130] exit:chunk-text[116,130] enter:block-quote-prefix[131,133] exit:block-quote-prefix[131,133] enter:chunk-text[133,137] enter:character-escape[133,135] exit:character-escape[133,135] enter:data[135,137] exit:data[135,137] exit:chunk-text[133,137] enter:line-ending-blank[138,139] exit:line-ending-blank[138,139] enter:block-quote-prefix[139,141] exit:block-quote-prefix[139,141] enter:chunk-text[141,156] enter:data[141,143] exit:data[141,143] enter:character-escape[143,145] exit:character-escape[143,145] enter:data[145,156] exit:data[145,156] exit:chunk-text[141,156] enter:block-quote-prefix[157,159] exit:block-quote-prefix[157,159] enter:chunk-text[159,163] enter:character-escape[159,161] exit:character-escape[159,161] enter:data[161,163] exit:data[161,163] exit:chunk-text[159,163] exit:block-quote[90,164] end=164
```

## parses: tree

```
Root[0,164]
  children[0]: Blockquote[0,21]
    children: Paragraph[2,21]
      children[0]: Text[2,4] value="a "
      children[1]: Text[4,9] value="\n"
      children[2]: Text[9,11] value=" b"
      children[3]: Text[11,12] value="\n"
      children[4]: Text[14,18] value=">"
      children[5]: Text[18,20] value=" c"
  children[1]: Blockquote[22,44]
    children: Paragraph[24,44]
      children[0]: Text[24,26] value="a "
      children[1]: Text[26,31] value="\n"
      children[2]: Text[31,33] value=" b"
      children[3]: Text[33,34] value="\n"
      children[4]: Text[36,41] value=">"
      children[5]: Text[41,43] value=" c"
  children[2]: Blockquote[45,68]
    children: Paragraph[47,68]
      children[0]: Text[47,49] value="a "
      children[1]: Text[49,58] value="\n"
      children[2]: Text[58,60] value=" b"
      children[3]: Text[60,61] value="\n"
      children[4]: Text[63,65] value=">"
      children[5]: Text[65,67] value=" c"
  children[3]: Blockquote[69,89]
    children: Paragraph[71,89]
      children[0]: Text[71,73] value="a "
      children[1]: Text[73,78] value="\n"
      children[2]: Text[78,80] value=" b"
      children[3]: Text[80,81] value="\n"
      children[4]: Text[85,88] value="> c"
  children[4]: Blockquote[90,113]
    children: Paragraph[92,113]
      children[0]: Text[92,105] value="a &newline; b"
      children[1]: Text[105,106] value="\n"
      children[2]: Text[108,110] value=">"
      children[3]: Text[110,112] value=" c"
  children[5]: Blockquote[114,138]
    children: Paragraph[116,138]
      children[0]: Text[116,118] value="a "
      children[1]: Text[118,120] value="&"
      children[2]: Text[120,130] value="NewLine; b"
      children[3]: Text[130,131] value="\n"
      children[4]: Text[133,135] value=">"
      children[5]: Text[135,137] value=" c"
  children[6]: Blockquote[139,164]
    children: Paragraph[141,164]
      children[0]: Text[141,143] value="a "
      children[1]: Text[143,145] value="\\"
      children[2]: Text[145,154] value="\n"
      children[3]: Text[154,156] value=" b"
      children[4]: Text[156,157] value="\n"
      children[5]: Text[159,161] value=">"
      children[6]: Text[161,163] value=" c"
```

## prints {"mode":"beautify"}: code

```
> a &#10; b
> &gt; c

> a &#xA; b
> &#62; c

> a &NewLine; b
> \> c

> a &#10; b
> \> c

> a &newline; b
> \> c

> a \&NewLine; b
> \> c

> a \\&NewLine; b
> \> c
```

## prints {"mode":"copy"}: code

```
> a &#10; b
> &gt; c

> a &#xA; b
> &#62; c

> a &NewLine; b
> \> c

> a &#10; b
    > c

> a &newline; b
> \> c

> a \&NewLine; b
> \> c

> a \\&NewLine; b
> \> c

```
