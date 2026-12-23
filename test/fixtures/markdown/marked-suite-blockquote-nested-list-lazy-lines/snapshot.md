## tokenizes: tokens

```
enter:block-quote[0,39] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,7] enter:data[2,7] exit:data[2,7] exit:chunk-text[2,7] enter:block-quote-prefix[8,10] exit:block-quote-prefix[8,10] enter:chunk-text[10,11] enter:data[10,11] exit:data[10,11] exit:chunk-text[10,11] enter:chunk-text[12,13] enter:data[12,13] exit:data[12,13] exit:chunk-text[12,13] enter:line-ending-blank[14,15] exit:line-ending-blank[14,15] enter:block-quote-prefix[15,17] exit:block-quote-prefix[15,17] enter:chunk-text[17,22] enter:data[17,22] exit:data[17,22] exit:chunk-text[17,22] enter:block-quote-prefix[23,25] exit:block-quote-prefix[23,25] enter:chunk-text[25,30] enter:data[25,30] exit:data[25,30] exit:chunk-text[25,30] enter:block-quote-prefix[31,33] exit:block-quote-prefix[31,33] enter:chunk-text[33,36] enter:data[33,36] exit:data[33,36] exit:chunk-text[33,36] enter:chunk-text[37,38] enter:data[37,38] exit:data[37,38] exit:chunk-text[37,38] exit:block-quote[0,39] end=39
```

## parses: tree

```
Root[0,39]
  children[0]: Blockquote[0,14]
    children: Blockquote[2,14]
      children: List[4,14]
        children: ListItem[4,14]
          children: Paragraph[6,14]
            children[0]: Text[6,7] value="a"
            children[1]: Text[7,8] value="\n"
            children[2]: Text[10,11] value="b"
            children[3]: Text[11,12] value="\n"
            children[4]: Text[12,13] value="c"
  children[1]: Blockquote[15,39]
    children: Blockquote[17,39]
      children: List[19,39]
        children[0]: ListItem[19,23]
          children: Paragraph[21,23]
            children: Text[21,22] value="a"
        children[1]: ListItem[27,39]
          children: Paragraph[29,39]
            children[0]: Text[29,30] value="b"
            children[1]: Text[30,31] value="\n"
            children[2]: Text[35,36] value="c"
            children[3]: Text[36,37] value="\n"
            children[4]: Text[37,38] value="d"
```

## prints {"mode":"beautify"}: code

```
> > - a
> >   b
> >   c

> > - a
> > - b
> >   c
> >   d
```

## prints {"mode":"copy"}: code

```
> > - a
> b
c

> > - a
> > - b
>   c
d

```
