## tokenizes: tokens

```
enter:paragraph[0,10] enter:chunk-text[0,9] enter:emphasis[0,9] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,8] enter:data[1,8] exit:data[1,8] exit:chunk-text[1,8] enter:attention-sequence[8,9] exit:attention-sequence[8,9] exit:emphasis[0,9] exit:chunk-text[0,9] exit:paragraph[0,10] enter:line-ending-blank[10,11] exit:line-ending-blank[10,11] enter:paragraph[11,20] enter:chunk-text[11,19] enter:strong[11,19] enter:attention-sequence[11,13] exit:attention-sequence[11,13] enter:chunk-text[13,17] enter:data[13,17] exit:data[13,17] exit:chunk-text[13,17] enter:attention-sequence[17,19] exit:attention-sequence[17,19] exit:strong[11,19] exit:chunk-text[11,19] exit:paragraph[11,20] enter:line-ending-blank[20,21] exit:line-ending-blank[20,21] enter:paragraph[21,40] enter:chunk-text[21,39] enter:emphasis[21,39] enter:attention-sequence[21,22] exit:attention-sequence[21,22] enter:chunk-text[22,38] enter:strong[22,38] enter:attention-sequence[22,24] exit:attention-sequence[22,24] enter:chunk-text[24,36] enter:data[24,36] exit:data[24,36] exit:chunk-text[24,36] enter:attention-sequence[36,38] exit:attention-sequence[36,38] exit:strong[22,38] exit:chunk-text[22,38] enter:attention-sequence[38,39] exit:attention-sequence[38,39] exit:emphasis[21,39] exit:chunk-text[21,39] exit:paragraph[21,40] enter:line-ending-blank[40,41] exit:line-ending-blank[40,41] enter:paragraph[41,60] enter:chunk-text[41,59] enter:code-text[41,59] enter:code-text-sequence[41,42] exit:code-text-sequence[41,42] enter:code-text-data[42,58] exit:code-text-data[42,58] enter:code-text-sequence[58,59] exit:code-text-sequence[58,59] exit:code-text[41,59] exit:chunk-text[41,59] exit:paragraph[41,60] enter:line-ending-blank[60,61] exit:line-ending-blank[60,61] enter:paragraph[61,79] enter:chunk-text[61,78] enter:code-text[61,78] enter:code-text-sequence[61,62] exit:code-text-sequence[61,62] enter:code-text-data[62,77] exit:code-text-data[62,77] enter:code-text-sequence[77,78] exit:code-text-sequence[77,78] exit:code-text[61,78] exit:chunk-text[61,78] exit:paragraph[61,79] enter:line-ending-blank[79,80] exit:line-ending-blank[79,80] enter:paragraph[80,108] enter:chunk-text[80,107] enter:code-text[80,107] enter:code-text-sequence[80,81] exit:code-text-sequence[80,81] enter:code-text-data[81,106] exit:code-text-data[81,106] enter:code-text-sequence[106,107] exit:code-text-sequence[106,107] exit:code-text[80,107] exit:chunk-text[80,107] exit:paragraph[80,108] enter:line-ending-blank[108,109] exit:line-ending-blank[108,109] enter:paragraph[109,138] enter:chunk-text[109,137] enter:character-escape[109,111] exit:character-escape[109,111] enter:emphasis[111,135] enter:attention-sequence[111,112] exit:attention-sequence[111,112] enter:chunk-text[112,134] enter:data[112,134] exit:data[112,134] exit:chunk-text[112,134] enter:attention-sequence[134,135] exit:attention-sequence[134,135] exit:emphasis[111,135] enter:character-escape[135,137] exit:character-escape[135,137] exit:chunk-text[109,137] exit:paragraph[109,138] enter:line-ending-blank[138,139] exit:line-ending-blank[138,139] enter:paragraph[139,167] enter:chunk-text[139,166] enter:character-escape[139,141] exit:character-escape[139,141] enter:strong[141,164] enter:attention-sequence[141,143] exit:attention-sequence[141,143] enter:chunk-text[143,162] enter:data[143,162] exit:data[143,162] exit:chunk-text[143,162] enter:attention-sequence[162,164] exit:attention-sequence[162,164] exit:strong[141,164] enter:character-escape[164,166] exit:character-escape[164,166] exit:chunk-text[139,166] exit:paragraph[139,167] enter:line-ending-blank[167,168] exit:line-ending-blank[167,168] enter:paragraph[168,206] enter:chunk-text[168,205] enter:character-escape[168,170] exit:character-escape[168,170] enter:emphasis[170,203] enter:attention-sequence[170,171] exit:attention-sequence[170,171] enter:chunk-text[171,202] enter:strong[171,202] enter:attention-sequence[171,173] exit:attention-sequence[171,173] enter:chunk-text[173,200] enter:data[173,200] exit:data[173,200] exit:chunk-text[173,200] enter:attention-sequence[200,202] exit:attention-sequence[200,202] exit:strong[171,202] exit:chunk-text[171,202] enter:attention-sequence[202,203] exit:attention-sequence[202,203] exit:emphasis[170,203] enter:character-escape[203,205] exit:character-escape[203,205] exit:chunk-text[168,205] exit:paragraph[168,206] end=206
```

## parses: tree

```
Root[0,206]
  children[0]: Paragraph[0,10]
    children: Emphasis[0,9]
      children: Text[1,8] value="italics"
  children[1]: Paragraph[11,20]
    children: Strong[11,19]
      children: Text[13,17] value="bold"
  children[2]: Paragraph[21,40]
    children: Emphasis[21,39]
      children: Strong[22,38]
        children: Text[24,36] value="bold italics"
  children[3]: Paragraph[41,60]
    children: InlineCode[41,59] value="*quoted italics*"
  children[4]: Paragraph[61,79]
    children: InlineCode[61,78] value="**quoted bold**"
  children[5]: Paragraph[80,108]
    children: InlineCode[80,107] value="***quoted bold italics***"
  children[6]: Paragraph[109,138]
    children[0]: Text[109,111] value="`"
    children[1]: Emphasis[111,135]
      children: Text[112,134] value="escaped quoted italics"
    children[2]: Text[135,137] value="`"
  children[7]: Paragraph[139,167]
    children[0]: Text[139,141] value="`"
    children[1]: Strong[141,164]
      children: Text[143,162] value="escaped quoted bold"
    children[2]: Text[164,166] value="`"
  children[8]: Paragraph[168,206]
    children[0]: Text[168,170] value="`"
    children[1]: Emphasis[170,203]
      children: Strong[171,202]
        children: Text[173,200] value="escaped quoted bold italics"
    children[2]: Text[203,205] value="`"
```

## prints {"mode":"beautify"}: code

```
*italics*

**bold**

***bold italics***

`*quoted italics*`

`**quoted bold**`

`***quoted bold italics***`

\`*escaped quoted italics*\`

\`**escaped quoted bold**\`

\`***escaped quoted bold italics***\`
```

## prints {"mode":"copy"}: code

```
*italics*

**bold**

***bold italics***

`*quoted italics*`

`**quoted bold**`

`***quoted bold italics***`

\`*escaped quoted italics*\`

\`**escaped quoted bold**\`

\`***escaped quoted bold italics***\`

```
