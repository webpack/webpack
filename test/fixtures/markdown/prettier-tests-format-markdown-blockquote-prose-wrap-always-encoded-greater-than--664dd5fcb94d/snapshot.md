## tokenizes: tokens

```
enter:block-quote[0,102] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] enter:block-quote-prefix[6,8] exit:block-quote-prefix[6,8] enter:chunk-text[8,14] enter:data[8,14] exit:data[8,14] exit:chunk-text[8,14] enter:line-ending-blank[15,16] exit:line-ending-blank[15,16] enter:block-quote-prefix[16,18] exit:block-quote-prefix[16,18] enter:chunk-text[18,21] enter:data[18,21] exit:data[18,21] exit:chunk-text[18,21] enter:block-quote-prefix[22,24] exit:block-quote-prefix[22,24] enter:chunk-text[24,31] enter:data[24,31] exit:data[24,31] exit:chunk-text[24,31] enter:line-ending-blank[32,33] exit:line-ending-blank[32,33] enter:block-quote-prefix[33,35] exit:block-quote-prefix[33,35] enter:chunk-text[35,38] enter:data[35,38] exit:data[35,38] exit:chunk-text[35,38] enter:block-quote-prefix[39,41] exit:block-quote-prefix[39,41] enter:chunk-text[41,49] enter:data[41,49] exit:data[41,49] exit:chunk-text[41,49] enter:line-ending-blank[50,51] exit:line-ending-blank[50,51] enter:block-quote-prefix[51,53] exit:block-quote-prefix[51,53] enter:chunk-text[53,56] enter:data[53,56] exit:data[53,56] exit:chunk-text[53,56] enter:block-quote-prefix[57,59] exit:block-quote-prefix[57,59] enter:chunk-text[59,65] enter:data[59,65] exit:data[59,65] exit:chunk-text[59,65] enter:line-ending-blank[66,67] exit:line-ending-blank[66,67] enter:block-quote-prefix[67,69] exit:block-quote-prefix[67,69] enter:chunk-text[69,72] enter:data[69,72] exit:data[69,72] exit:chunk-text[69,72] enter:block-quote-prefix[73,75] exit:block-quote-prefix[73,75] enter:chunk-text[75,83] enter:data[75,83] exit:data[75,83] exit:chunk-text[75,83] enter:line-ending-blank[84,85] exit:line-ending-blank[84,85] enter:block-quote-prefix[85,87] exit:block-quote-prefix[85,87] enter:chunk-text[87,90] enter:data[87,90] exit:data[87,90] exit:chunk-text[87,90] enter:block-quote-prefix[91,93] exit:block-quote-prefix[91,93] enter:chunk-text[93,101] enter:data[93,101] exit:data[93,101] exit:chunk-text[93,101] exit:block-quote[0,102] end=102
```

## parses: tree

```
Root[0,102]
  children[0]: Blockquote[0,15]
    children: Blockquote[2,15]
      children: Paragraph[4,15]
        children[0]: Text[4,5] value="a"
        children[1]: Text[5,6] value="\n"
        children[2]: Text[8,12] value=">"
        children[3]: Text[12,14] value=" b"
  children[1]: Blockquote[16,32]
    children: Blockquote[18,32]
      children: Paragraph[20,32]
        children[0]: Text[20,21] value="a"
        children[1]: Text[21,22] value="\n"
        children[2]: Text[24,29] value=">"
        children[3]: Text[29,31] value=" b"
  children[2]: Blockquote[33,50]
    children: Blockquote[35,50]
      children: Paragraph[37,50]
        children[0]: Text[37,38] value="a"
        children[1]: Text[38,39] value="\n"
        children[2]: Text[41,47] value=">"
        children[3]: Text[47,49] value=" b"
  children[3]: Blockquote[51,66]
    children: Blockquote[53,66]
      children: Paragraph[55,66]
        children[0]: Text[55,56] value="a"
        children[1]: Text[56,57] value="\n"
        children[2]: Text[59,63] value=">"
        children[3]: Text[63,65] value=" b"
  children[4]: Blockquote[67,84]
    children: Blockquote[69,84]
      children: Paragraph[71,84]
        children[0]: Text[71,72] value="a"
        children[1]: Text[72,73] value="\n"
        children[2]: Text[75,81] value=">"
        children[3]: Text[81,83] value=" b"
  children[5]: Blockquote[85,102]
    children: Blockquote[87,102]
      children: Paragraph[89,102]
        children[0]: Text[89,90] value="a"
        children[1]: Text[90,91] value="\n"
        children[2]: Text[93,99] value=">"
        children[3]: Text[99,101] value=" b"
```

## prints {"mode":"beautify"}: code

```
> > a
> > &gt; b

> > a
> > &#62; b

> > a
> > &#x3e; b

> > a
> > &GT; b

> > a
> > &#062; b

> > a
> > &#x3E; b
```

## prints {"mode":"copy"}: code

```
> > a
> &gt; b

> > a
> &#62; b

> > a
> &#x3e; b

> > a
> &GT; b

> > a
> &#062; b

> > a
> &#x3E; b

```
