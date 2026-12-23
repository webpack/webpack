## tokenizes: tokens

```
enter:block-quote[0,32] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,6] enter:data[2,6] exit:data[2,6] exit:chunk-text[2,6] enter:chunk-text[7,8] enter:data[7,8] exit:data[7,8] exit:chunk-text[7,8] enter:line-ending-blank[9,10] exit:line-ending-blank[9,10] enter:block-quote-prefix[10,12] exit:block-quote-prefix[10,12] enter:chunk-text[12,17] enter:data[12,17] exit:data[12,17] exit:chunk-text[12,17] enter:chunk-text[18,19] enter:data[18,19] exit:data[18,19] exit:chunk-text[18,19] enter:line-ending-blank[20,21] exit:line-ending-blank[20,21] enter:block-quote-prefix[21,23] exit:block-quote-prefix[21,23] enter:chunk-text[23,29] enter:data[23,29] exit:data[23,29] exit:chunk-text[23,29] enter:chunk-text[30,31] enter:data[30,31] exit:data[30,31] exit:chunk-text[30,31] exit:block-quote[0,32] end=32
```

## parses: tree

```
Root[0,32]
  children[0]: Blockquote[0,9]
    children: List[2,9]
      children: ListItem[2,9]
        children: Paragraph[4,9]
          children[0]: Text[4,5] value="a"
          children[1]: Text[6,7] value="\n"
          children[2]: Text[7,8] value="b"
  children[1]: Blockquote[10,20]
    children: List[12,20] value=1 ordered
      children: ListItem[12,20]
        children: Paragraph[15,20]
          children[0]: Text[15,16] value="a"
          children[1]: Text[17,18] value="\n"
          children[2]: Text[18,19] value="b"
  children[2]: Blockquote[21,32]
    children: Blockquote[23,32]
      children: List[25,32]
        children: ListItem[25,32]
          children: Paragraph[27,32]
            children[0]: Text[27,28] value="a"
            children[1]: Text[29,30] value="\n"
            children[2]: Text[30,31] value="b"
```

## prints {"mode":"beautify"}: code

```
> - a
>   b

> 1. a
>    b

> > - a
> >   b
```

## prints {"mode":"copy"}: code

```
> - a 
b

> 1. a	
b

> > - a 
b

```
