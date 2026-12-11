## tokenizes: tokens

```
enter:block-quote[0,8] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,7] enter:data[2,7] exit:data[2,7] exit:chunk-text[2,7] exit:block-quote[0,8] enter:code-indented[8,21] exit:code-indented[8,21] enter:line-ending-blank[21,22] exit:line-ending-blank[21,22] enter:block-quote[22,51] enter:block-quote-prefix[22,24] exit:block-quote-prefix[22,24] enter:chunk-text[24,29] enter:data[24,29] exit:data[24,29] exit:chunk-text[24,29] enter:block-quote-prefix[31,33] exit:block-quote-prefix[31,33] enter:chunk-text[33,39] enter:data[33,39] exit:data[33,39] exit:chunk-text[33,39] enter:line-ending-blank[40,41] exit:line-ending-blank[40,41] enter:block-quote-prefix[41,43] exit:block-quote-prefix[41,43] enter:chunk-text[43,50] enter:data[43,50] exit:data[43,50] exit:chunk-text[43,50] exit:block-quote[22,51] enter:code-indented[51,64] exit:code-indented[51,64] enter:line-ending-blank[64,65] exit:line-ending-blank[64,65] enter:block-quote[65,73] enter:block-quote-prefix[65,67] exit:block-quote-prefix[65,67] enter:chunk-text[67,72] enter:data[67,72] exit:data[67,72] exit:chunk-text[67,72] exit:block-quote[65,73] enter:code-indented[73,87] exit:code-indented[73,87] end=87
```

## parses: tree

```
Root[0,87]
  children[0]: Blockquote[0,51]
    children[0]: Paragraph[2,8]
      children: Text[2,7] value="first"
    children[1]: Blockquote[12,21]
      children: Paragraph[14,21]
        children: Text[14,20] value="second"
    children[2]: Paragraph[24,40]
      children: Text[24,39] value="first\nsecond"
    children[3]: Blockquote[43,51]
      children: Paragraph[45,51]
        children: Text[45,50] value="first"
  children[1]: Code[51,64] value="> second\n" indented
  children[2]: Blockquote[65,87]
    children[0]: Paragraph[67,73]
      children: Text[67,72] value="first"
    children[1]: Blockquote[77,87]
      children: Blockquote[78,87]
        children: Paragraph[80,87]
          children: Text[80,86] value="second"
```

## prints {"mode":"beautify"}: code

```
> first
>
> > second
>
> first
> second
>
> > first

    > second

> first
>
> > > second
```
