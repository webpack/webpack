## tokenizes: tokens

```
enter:setext-heading[0,9] enter:chunk-text[0,3] enter:data[0,3] exit:data[0,3] exit:chunk-text[0,3] enter:setext-heading-line[4,9] exit:setext-heading-line[4,9] exit:setext-heading[0,9] enter:line-ending-blank[9,10] exit:line-ending-blank[9,10] enter:setext-heading[10,19] enter:chunk-text[10,13] enter:data[10,13] exit:data[10,13] exit:chunk-text[10,13] enter:setext-heading-line[14,19] exit:setext-heading-line[14,19] exit:setext-heading[10,19] enter:line-ending-blank[19,20] exit:line-ending-blank[19,20] enter:setext-heading[20,33] enter:chunk-text[20,23] enter:data[20,23] exit:data[20,23] exit:chunk-text[20,23] enter:setext-heading-line[24,33] exit:setext-heading-line[24,33] exit:setext-heading[20,33] enter:line-ending-blank[33,34] exit:line-ending-blank[33,34] enter:setext-heading[34,47] enter:chunk-text[34,41] enter:data[34,41] exit:data[34,41] exit:chunk-text[34,41] enter:setext-heading-line[42,47] exit:setext-heading-line[42,47] exit:setext-heading[34,47] enter:line-ending-blank[47,48] exit:line-ending-blank[47,48] enter:setext-heading[48,64] enter:chunk-text[48,57] enter:data[48,52] exit:data[48,52] enter:emphasis[52,57] enter:attention-sequence[52,53] exit:attention-sequence[52,53] enter:chunk-text[53,56] enter:data[53,56] exit:data[53,56] exit:chunk-text[53,56] enter:attention-sequence[56,57] exit:attention-sequence[56,57] exit:emphasis[52,57] exit:chunk-text[48,57] enter:setext-heading-line[58,64] exit:setext-heading-line[58,64] exit:setext-heading[48,64] enter:line-ending-blank[64,65] exit:line-ending-blank[64,65] enter:block-quote[65,104] enter:block-quote-prefix[65,67] exit:block-quote-prefix[65,67] enter:chunk-text[67,70] enter:data[67,70] exit:data[67,70] exit:chunk-text[67,70] enter:block-quote-prefix[71,73] exit:block-quote-prefix[71,73] enter:chunk-text[73,77] enter:data[73,77] exit:data[73,77] exit:chunk-text[73,77] enter:line-ending-blank[78,79] exit:line-ending-blank[78,79] enter:block-quote-prefix[79,81] exit:block-quote-prefix[79,81] enter:chunk-text[81,84] enter:data[81,84] exit:data[81,84] exit:chunk-text[81,84] enter:block-quote-prefix[85,87] exit:block-quote-prefix[85,87] enter:chunk-text[87,91] enter:data[87,91] exit:data[87,91] exit:chunk-text[87,91] enter:line-ending-blank[92,93] exit:line-ending-blank[92,93] enter:block-quote-prefix[93,95] exit:block-quote-prefix[93,95] enter:chunk-text[95,98] enter:data[95,98] exit:data[95,98] exit:chunk-text[95,98] enter:chunk-text[99,103] enter:data[99,103] exit:data[99,103] exit:chunk-text[99,103] exit:block-quote[65,104] enter:line-ending-blank[104,105] exit:line-ending-blank[104,105] enter:paragraph[105,118] enter:chunk-text[105,117] enter:data[105,117] exit:data[105,117] exit:chunk-text[105,117] exit:paragraph[105,118] enter:line-ending-blank[118,119] exit:line-ending-blank[118,119] enter:paragraph[119,127] enter:chunk-text[119,126] enter:data[119,126] exit:data[119,126] exit:chunk-text[119,126] exit:paragraph[119,127] enter:line-ending-blank[127,128] exit:line-ending-blank[127,128] enter:thematic-break[128,133] exit:thematic-break[128,133] enter:line-ending-blank[133,134] exit:line-ending-blank[133,134] enter:list-unordered[134,147] enter:list-item[134,147] enter:list-item-prefix[134,135] enter:list-item-marker[134,135] exit:list-item-marker[134,135] exit:list-item-prefix[134,135] enter:chunk-text[136,139] enter:data[136,139] exit:data[136,139] exit:chunk-text[136,139] enter:chunk-text[142,146] enter:data[142,146] exit:data[142,146] exit:chunk-text[142,146] exit:list-item[134,147] exit:list-unordered[134,147] end=147
```

## parses: tree

```
Root[0,147]
  children[0]: Heading[0,9] value=1 setext
    children: Text[0,3] value="Foo"
  children[1]: Heading[10,19] value=2 setext
    children: Text[10,13] value="Foo"
  children[2]: Heading[20,33] value=2 setext
    children: Text[20,23] value="Foo"
  children[3]: Heading[34,47] value=1 setext
    children[0]: Text[34,37] value="Foo"
    children[1]: Text[37,38] value="\n"
    children[2]: Text[38,41] value="Bar"
  children[4]: Heading[48,64] value=2 setext
    children[0]: Text[48,52] value="Foo "
    children[1]: Emphasis[52,57]
      children: Text[53,56] value="bar"
  children[5]: Blockquote[65,78]
    children: Heading[67,78] value=1 setext
      children: Text[67,70] value="Bar"
  children[6]: Blockquote[79,92]
    children: Heading[81,92] value=2 setext
      children: Text[81,84] value="Baz"
  children[7]: Blockquote[93,104]
    children: Paragraph[95,104]
      children[0]: Text[95,98] value="Foo"
      children[1]: Text[98,99] value="\n"
      children[2]: Text[99,102] value="==="
  children[8]: Paragraph[105,118]
    children[0]: Text[105,108] value="Foo"
    children[1]: Text[108,109] value="\n"
    children[2]: Text[113,116] value="---"
  children[9]: Paragraph[119,127]
    children[0]: Text[119,122] value="Foo"
    children[1]: Text[122,123] value="\n"
    children[2]: Text[123,126] value="=\t="
  children[10]: ThematicBreak[128,133]
  children[11]: List[134,147]
    children: ListItem[134,147]
      children: Heading[136,147] value=2 setext
        children: Text[136,139] value="Foo"
```

## prints {"mode":"beautify"}: code

```
Foo
===

Foo
---

Foo
---

Foo
Bar
===

Foo *bar*
---

> Bar
> ===

> Baz
> ---

> Foo
> \=\=\=

Foo
\-\-\-

Foo
=	=

***

- Foo
  ---
```

## prints {"mode":"copy"}: code

```
Foo
===	

Foo
---	

Foo
   ----	

Foo
Bar
===	

Foo *bar*
--- 	

> Bar
> ===	

> Baz
> ---	

> Foo
===	

Foo
    ---	

Foo
=	=

---	

- Foo
  ---	

```
