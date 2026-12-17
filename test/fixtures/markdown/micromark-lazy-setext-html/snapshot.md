## tokenizes: tokens

```
enter:block-quote[0,78] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] enter:chunk-text[4,5] enter:data[4,5] exit:data[4,5] exit:chunk-text[4,5] enter:chunk-text[6,12] enter:html-text[6,12] exit:html-text[6,12] exit:chunk-text[6,12] enter:chunk-text[13,19] enter:emphasis[13,19] enter:attention-sequence[13,14] exit:attention-sequence[13,14] enter:chunk-text[14,18] enter:data[14,18] exit:data[14,18] exit:chunk-text[14,18] enter:attention-sequence[18,19] exit:attention-sequence[18,19] exit:emphasis[13,19] exit:chunk-text[13,19] enter:line-ending-blank[20,21] exit:line-ending-blank[20,21] enter:block-quote-prefix[21,23] exit:block-quote-prefix[21,23] enter:chunk-text[23,26] enter:data[23,26] exit:data[23,26] exit:chunk-text[23,26] enter:block-quote-prefix[27,29] exit:block-quote-prefix[27,29] enter:chunk-text[29,30] enter:data[29,30] exit:data[29,30] exit:chunk-text[29,30] enter:block-quote-prefix[31,33] exit:block-quote-prefix[31,33] enter:chunk-text[33,39] enter:html-text[33,39] exit:html-text[33,39] exit:chunk-text[33,39] enter:block-quote-prefix[40,42] exit:block-quote-prefix[40,42] enter:chunk-text[42,48] enter:emphasis[42,48] enter:attention-sequence[42,43] exit:attention-sequence[42,43] enter:chunk-text[43,47] enter:data[43,47] exit:data[43,47] exit:chunk-text[43,47] enter:attention-sequence[47,48] exit:attention-sequence[47,48] exit:emphasis[42,48] exit:chunk-text[42,48] enter:line-ending-blank[49,50] exit:line-ending-blank[49,50] enter:block-quote-prefix[50,52] exit:block-quote-prefix[50,52] enter:chunk-text[52,55] enter:data[52,55] exit:data[52,55] exit:chunk-text[52,55] enter:block-quote-prefix[56,58] exit:block-quote-prefix[56,58] enter:chunk-text[58,59] enter:data[58,59] exit:data[58,59] exit:chunk-text[58,59] enter:block-quote-prefix[60,62] exit:block-quote-prefix[60,62] enter:chunk-text[62,68] enter:html-text[62,68] exit:html-text[62,68] exit:chunk-text[62,68] enter:block-quote-prefix[69,71] exit:block-quote-prefix[69,71] enter:chunk-text[71,77] enter:emphasis[71,77] enter:attention-sequence[71,72] exit:attention-sequence[71,72] enter:chunk-text[72,76] enter:data[72,76] exit:data[72,76] exit:chunk-text[72,76] enter:attention-sequence[76,77] exit:attention-sequence[76,77] exit:emphasis[71,77] exit:chunk-text[71,77] exit:block-quote[0,78] enter:line-ending-blank[78,79] exit:line-ending-blank[78,79] enter:list-unordered[79,117] enter:list-item[79,99] enter:list-item-prefix[79,80] enter:list-item-marker[79,80] exit:list-item-marker[79,80] exit:list-item-prefix[79,80] enter:chunk-text[81,82] enter:data[81,82] exit:data[81,82] exit:chunk-text[81,82] enter:chunk-text[83,84] enter:data[83,84] exit:data[83,84] exit:chunk-text[83,84] enter:chunk-text[85,91] enter:html-text[85,91] exit:html-text[85,91] exit:chunk-text[85,91] enter:chunk-text[92,98] enter:emphasis[92,98] enter:attention-sequence[92,93] exit:attention-sequence[92,93] enter:chunk-text[93,97] enter:data[93,97] exit:data[93,97] exit:chunk-text[93,97] enter:attention-sequence[97,98] exit:attention-sequence[97,98] exit:emphasis[92,98] exit:chunk-text[92,98] exit:list-item[79,99] enter:line-ending-blank[99,100] exit:line-ending-blank[99,100] enter:list-item[100,117] enter:list-item-prefix[100,101] enter:list-item-marker[100,101] exit:list-item-marker[100,101] exit:list-item-prefix[100,101] enter:chunk-text[102,103] enter:data[102,103] exit:data[102,103] exit:chunk-text[102,103] enter:chunk-text[106,107] enter:data[106,107] exit:data[106,107] exit:chunk-text[106,107] enter:chunk-text[110,116] enter:data[110,116] exit:data[110,116] exit:chunk-text[110,116] exit:list-item[100,117] exit:list-unordered[79,117] end=117
```

## parses: tree

```
Root[0,117]
  children[0]: Blockquote[0,20]
    children: Paragraph[2,20]
      children[0]: Text[2,3] value="a"
      children[1]: Text[3,4] value="\n"
      children[2]: Text[4,5] value="="
      children[3]: Text[5,6] value="\n"
      children[4]: Html[6,12] value="<span>"
      children[5]: Text[12,13] value="\n"
      children[6]: Emphasis[13,19]
        children: Text[14,18] value="tail"
  children[1]: Blockquote[21,49]
    children: Blockquote[23,49]
      children: Paragraph[25,49]
        children[0]: Text[25,26] value="a"
        children[1]: Text[26,27] value="\n"
        children[2]: Text[29,30] value="="
        children[3]: Text[30,31] value="\n"
        children[4]: Html[33,39] value="<span>"
        children[5]: Text[39,40] value="\n"
        children[6]: Emphasis[42,48]
          children: Text[43,47] value="tail"
  children[2]: Blockquote[50,78]
    children: List[52,78]
      children: ListItem[52,78]
        children: Paragraph[54,78]
          children[0]: Text[54,55] value="a"
          children[1]: Text[55,56] value="\n"
          children[2]: Text[58,59] value="="
          children[3]: Text[59,60] value="\n"
          children[4]: Html[62,68] value="<span>"
          children[5]: Text[68,69] value="\n"
          children[6]: Emphasis[71,77]
            children: Text[72,76] value="tail"
  children[3]: List[79,117] spread
    children[0]: ListItem[79,99]
      children: Paragraph[81,99]
        children[0]: Text[81,82] value="a"
        children[1]: Text[82,83] value="\n"
        children[2]: Text[83,84] value="="
        children[3]: Text[84,85] value="\n"
        children[4]: Html[85,91] value="<span>"
        children[5]: Text[91,92] value="\n"
        children[6]: Emphasis[92,98]
          children: Text[93,97] value="tail"
    children[1]: ListItem[100,117]
      children[0]: Heading[102,108] value=1 setext
        children: Text[102,103] value="a"
      children[1]: Html[110,117] value="<span>\n"
```

## prints {"mode":"beautify"}: code

```
> a
> \=
> <span>
> *tail*

> > a
> > \=
> > <span>
> > *tail*

> - a
>   \=
>   <span>
>   *tail*

- a
  \=
  <span>
  *tail*

- a
  ===
  <span>

```

## prints {"mode":"copy"}: code

```
> a
=
<span>
*tail*

> > a
> =
> <span>
> *tail*

> - a
> =
> <span>
> *tail*

- a
=
<span>
*tail*

- a
  =
  <span>

```
