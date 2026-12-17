## tokenizes: tokens

```
enter:block-quote[0,10] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] enter:chunk-text[4,7] enter:html-text[4,7] exit:html-text[4,7] exit:chunk-text[4,7] enter:chunk-text[8,9] enter:data[8,9] exit:data[8,9] exit:chunk-text[8,9] exit:block-quote[0,10] enter:line-ending-blank[10,11] exit:line-ending-blank[10,11] enter:list-unordered[11,21] enter:list-item[11,21] enter:list-item-prefix[11,12] enter:list-item-marker[11,12] exit:list-item-marker[11,12] exit:list-item-prefix[11,12] enter:chunk-text[13,14] enter:data[13,14] exit:data[13,14] exit:chunk-text[13,14] enter:chunk-text[15,18] enter:html-text[15,18] exit:html-text[15,18] exit:chunk-text[15,18] enter:chunk-text[19,20] enter:data[19,20] exit:data[19,20] exit:chunk-text[19,20] exit:list-item[11,21] exit:list-unordered[11,21] enter:line-ending-blank[21,22] exit:line-ending-blank[21,22] enter:block-quote[22,63] enter:block-quote-prefix[22,24] exit:block-quote-prefix[22,24] enter:chunk-text[24,27] enter:data[24,27] exit:data[24,27] exit:chunk-text[24,27] enter:chunk-text[28,31] enter:html-text[28,31] exit:html-text[28,31] exit:chunk-text[28,31] enter:chunk-text[32,33] enter:data[32,33] exit:data[32,33] exit:chunk-text[32,33] enter:line-ending-blank[34,35] exit:line-ending-blank[34,35] enter:block-quote-prefix[35,37] exit:block-quote-prefix[35,37] enter:chunk-text[37,40] enter:data[37,40] exit:data[37,40] exit:chunk-text[37,40] enter:chunk-text[41,44] enter:html-text[41,44] exit:html-text[41,44] exit:chunk-text[41,44] enter:chunk-text[45,46] enter:data[45,46] exit:data[45,46] exit:chunk-text[45,46] enter:line-ending-blank[47,48] exit:line-ending-blank[47,48] enter:block-quote-prefix[48,50] exit:block-quote-prefix[48,50] enter:chunk-text[50,51] enter:data[50,51] exit:data[50,51] exit:chunk-text[50,51] enter:block-quote-prefix[52,54] exit:block-quote-prefix[52,54] enter:chunk-text[54,57] enter:html-text[54,57] exit:html-text[54,57] exit:chunk-text[54,57] enter:line-ending-blank[58,59] exit:line-ending-blank[58,59] enter:block-quote-prefix[59,61] exit:block-quote-prefix[59,61] enter:chunk-text[61,62] enter:data[61,62] exit:data[61,62] exit:chunk-text[61,62] exit:block-quote[22,63] enter:html-flow[63,69] exit:html-flow[63,69] enter:line-ending-blank[69,70] exit:line-ending-blank[69,70] enter:block-quote[70,74] enter:block-quote-prefix[70,72] exit:block-quote-prefix[70,72] enter:chunk-text[72,73] enter:data[72,73] exit:data[72,73] exit:chunk-text[72,73] exit:block-quote[70,74] enter:line-ending-blank[74,75] exit:line-ending-blank[74,75] enter:html-flow[75,79] exit:html-flow[75,79] end=79
```

## parses: tree

```
Root[0,79]
  children[0]: Blockquote[0,10]
    children: Paragraph[2,10]
      children[0]: Text[2,3] value="a"
      children[1]: Text[3,4] value="\n"
      children[2]: Html[4,7] value="<b>"
      children[3]: Text[7,8] value="\n"
      children[4]: Text[8,9] value="c"
  children[1]: List[11,21]
    children: ListItem[11,21]
      children: Paragraph[13,21]
        children[0]: Text[13,14] value="a"
        children[1]: Text[14,15] value="\n"
        children[2]: Html[15,18] value="<b>"
        children[3]: Text[18,19] value="\n"
        children[4]: Text[19,20] value="c"
  children[2]: Blockquote[22,34]
    children: Blockquote[24,34]
      children: Paragraph[26,34]
        children[0]: Text[26,27] value="a"
        children[1]: Text[27,28] value="\n"
        children[2]: Html[28,31] value="<b>"
        children[3]: Text[31,32] value="\n"
        children[4]: Text[32,33] value="c"
  children[3]: Blockquote[35,47]
    children: List[37,47]
      children: ListItem[37,47]
        children: Paragraph[39,47]
          children[0]: Text[39,40] value="a"
          children[1]: Text[40,41] value="\n"
          children[2]: Html[41,44] value="<b>"
          children[3]: Text[44,45] value="\n"
          children[4]: Text[45,46] value="c"
  children[4]: Blockquote[48,58]
    children: Paragraph[50,58]
      children[0]: Text[50,51] value="a"
      children[1]: Text[51,52] value="\n"
      children[2]: Html[54,57] value="<b>"
  children[5]: Blockquote[59,63]
    children: Paragraph[61,63]
      children: Text[61,62] value="a"
  children[6]: Html[63,69] value="<div>\n"
  children[7]: Blockquote[70,74]
    children: Paragraph[72,74]
      children: Text[72,73] value="a"
  children[8]: Html[75,79] value="<b>\n"
```

## prints {"mode":"beautify"}: code

```
> a
> <b>
> c

- a
  <b>
  c

> > a
> > <b>
> > c

> - a
>   <b>
>   c

> a
> <b>

> a

<div>

> a

<b>

```

## prints {"mode":"copy"}: code

```
> a
<b>
c

- a
<b>
c

> > a
<b>
c

> - a
<b>
c

> a
> <b>

> a
<div>

> a

<b>

```
