## tokenizes: tokens

```
enter:block-quote[0,68] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] enter:chunk-text[6,7] enter:data[6,7] exit:data[6,7] exit:chunk-text[6,7] enter:block-quote-prefix[8,9] exit:block-quote-prefix[8,9] enter:block-quote-prefix[10,12] exit:block-quote-prefix[10,12] enter:chunk-text[12,13] enter:data[12,13] exit:data[12,13] exit:chunk-text[12,13] enter:line-ending-blank[14,15] exit:line-ending-blank[14,15] enter:block-quote-prefix[15,17] exit:block-quote-prefix[15,17] enter:chunk-text[17,20] enter:data[17,20] exit:data[17,20] exit:chunk-text[17,20] enter:chunk-text[21,22] enter:data[21,22] exit:data[21,22] exit:chunk-text[21,22] enter:block-quote-prefix[23,25] exit:block-quote-prefix[23,25] enter:chunk-text[25,34] enter:data[25,34] exit:data[25,34] exit:chunk-text[25,34] enter:line-ending-blank[35,36] exit:line-ending-blank[35,36] enter:block-quote-prefix[36,38] exit:block-quote-prefix[36,38] enter:chunk-text[38,41] enter:data[38,41] exit:data[38,41] exit:chunk-text[38,41] enter:chunk-text[42,43] enter:data[42,43] exit:data[42,43] exit:chunk-text[42,43] enter:block-quote-prefix[44,46] exit:block-quote-prefix[44,46] enter:chunk-text[46,49] enter:data[46,49] exit:data[46,49] exit:chunk-text[46,49] enter:line-ending-blank[50,51] exit:line-ending-blank[50,51] enter:block-quote-prefix[51,53] exit:block-quote-prefix[51,53] enter:chunk-text[53,56] enter:data[53,56] exit:data[53,56] exit:chunk-text[53,56] enter:chunk-text[57,58] enter:data[57,58] exit:data[57,58] exit:chunk-text[57,58] enter:block-quote-prefix[59,61] exit:block-quote-prefix[59,61] enter:chunk-text[61,67] enter:data[61,67] exit:data[61,67] exit:chunk-text[61,67] exit:block-quote[0,68] end=68
```

## parses: tree

```
Root[0,68]
  children[0]: Blockquote[0,14]
    children[0]: Blockquote[2,8]
      children: Paragraph[4,8]
        children[0]: Text[4,5] value="a"
        children[1]: Text[5,6] value="\n"
        children[2]: Text[6,7] value="b"
    children[1]: Paragraph[12,14]
      children: Text[12,13] value="c"
  children[1]: Blockquote[15,35]
    children[0]: Blockquote[17,23]
      children: Paragraph[19,23]
        children[0]: Text[19,20] value="a"
        children[1]: Text[20,21] value="\n"
        children[2]: Text[21,22] value="b"
    children[1]: Heading[25,35] value=1
      children: Text[27,34] value="heading"
  children[2]: Blockquote[36,50]
    children[0]: Blockquote[38,44]
      children: Paragraph[40,44]
        children[0]: Text[40,41] value="a"
        children[1]: Text[41,42] value="\n"
        children[2]: Text[42,43] value="b"
    children[1]: ThematicBreak[46,50]
  children[3]: Blockquote[51,68]
    children[0]: Blockquote[53,59]
      children: Paragraph[55,59]
        children[0]: Text[55,56] value="a"
        children[1]: Text[56,57] value="\n"
        children[2]: Text[57,58] value="b"
    children[1]: List[61,68]
      children: ListItem[61,68]
        children: Paragraph[63,68]
          children: Text[63,67] value="item"
```

## prints {"mode":"beautify"}: code

```
> > a
> > b
>
> c

> > a
> > b
>
> # heading

> > a
> > b
>
> ***

> > a
> > b
>
> - item
```

## prints {"mode":"copy"}: code

```
> > a
b
>
> c

> > a
b
> # heading

> > a
b
> ---

> > a
b
> - item

```
