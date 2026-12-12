## tokenizes: tokens

```
enter:block-quote[0,8] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,7] enter:data[2,7] exit:data[2,7] exit:chunk-text[2,7] exit:block-quote[0,8] enter:code-indented[8,21] exit:code-indented[8,21] enter:line-ending-blank[21,22] exit:line-ending-blank[21,22] enter:block-quote[22,30] enter:block-quote-prefix[22,24] exit:block-quote-prefix[22,24] enter:chunk-text[24,29] enter:data[24,29] exit:data[24,29] exit:chunk-text[24,29] exit:block-quote[22,30] enter:code-indented[30,40] exit:code-indented[30,40] enter:line-ending-blank[40,41] exit:line-ending-blank[40,41] enter:block-quote[41,51] enter:block-quote-prefix[41,43] exit:block-quote-prefix[41,43] enter:chunk-text[43,50] enter:data[43,50] exit:data[43,50] exit:chunk-text[43,50] exit:block-quote[41,51] enter:code-indented[51,64] exit:code-indented[51,64] enter:line-ending-blank[64,65] exit:line-ending-blank[64,65] enter:block-quote[65,73] enter:block-quote-prefix[65,67] exit:block-quote-prefix[65,67] enter:chunk-text[67,72] enter:data[67,72] exit:data[67,72] exit:chunk-text[67,72] exit:block-quote[65,73] enter:code-indented[73,87] exit:code-indented[73,87] end=87
```

## parses: tree

```
Root[0,87]
  children[0]: Blockquote[0,21]
    children: Paragraph[2,21]
      children[0]: Text[2,7] value="first"
      children[1]: Text[7,8] value="\n"
      children[2]: Text[12,20] value="> second"
  children[1]: Blockquote[22,40]
    children: Paragraph[24,40]
      children[0]: Text[24,29] value="first"
      children[1]: Text[29,30] value="\n"
      children[2]: Text[31,39] value="> second"
  children[2]: Blockquote[41,64]
    children: Blockquote[43,64]
      children: Paragraph[45,64]
        children[0]: Text[45,50] value="first"
        children[1]: Text[50,51] value="\n"
        children[2]: Text[55,63] value="> second"
  children[3]: Blockquote[65,87]
    children: Paragraph[67,87]
      children[0]: Text[67,72] value="first"
      children[1]: Text[72,73] value="\n"
      children[2]: Text[77,86] value=">> second"
```

## prints {"mode":"beautify"}: code

```
> first
> \> second

> first
> \> second

> > first
> > \> second

> first
> \>\> second
```

## prints {"mode":"copy"}: code

```
> first
    > second

> first
	> second

> > first
    > second

> first
    >> second

```
