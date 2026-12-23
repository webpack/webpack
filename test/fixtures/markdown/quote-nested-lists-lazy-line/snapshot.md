## tokenizes: tokens

```
enter:block-quote[0,21] enter:block-quote-prefix[0,1] exit:block-quote-prefix[0,1] enter:chunk-text[1,10] enter:data[1,10] exit:data[1,10] exit:chunk-text[1,10] enter:block-quote-prefix[11,13] exit:block-quote-prefix[11,13] enter:chunk-text[13,18] enter:data[13,18] exit:data[13,18] exit:chunk-text[13,18] enter:chunk-text[19,20] enter:data[19,20] exit:data[19,20] exit:chunk-text[19,20] exit:block-quote[0,21] enter:line-ending-blank[21,22] exit:line-ending-blank[21,22] enter:thematic-break[22,26] exit:thematic-break[22,26] enter:line-ending-blank[26,27] exit:line-ending-blank[26,27] enter:block-quote[27,67] enter:block-quote-prefix[27,28] exit:block-quote-prefix[27,28] enter:chunk-text[28,37] enter:data[28,37] exit:data[28,37] exit:chunk-text[28,37] enter:block-quote-prefix[38,40] exit:block-quote-prefix[38,40] enter:chunk-text[40,45] enter:data[40,45] exit:data[40,45] exit:chunk-text[40,45] enter:block-quote-prefix[46,48] exit:block-quote-prefix[46,48] enter:chunk-text[48,57] enter:data[48,57] exit:data[48,57] exit:chunk-text[48,57] enter:block-quote-prefix[58,60] exit:block-quote-prefix[58,60] enter:chunk-text[60,66] enter:data[60,65] exit:data[60,65] enter:data[65,66] exit:data[65,66] exit:chunk-text[60,66] exit:block-quote[27,67] end=67
```

## parses: tree

```
Root[0,67]
  children[0]: Blockquote[0,21]
    children: List[1,21] value=0 ordered
      children: ListItem[1,21]
        children: List[6,21] value=0 ordered
          children: ListItem[6,21]
            children: Paragraph[9,21]
              children[0]: Text[9,10] value="\""
              children[1]: Text[10,11] value="\n"
              children[2]: Text[17,18] value="*"
              children[3]: Text[18,19] value="\n"
              children[4]: Text[19,20] value="a"
  children[1]: ThematicBreak[22,26]
  children[2]: Blockquote[27,67]
    children: List[28,67] value=0 ordered
      children: ListItem[28,67]
        children: List[33,67] value=0 ordered
          children: ListItem[33,67]
            children: Paragraph[36,67]
              children[0]: Text[36,37] value="\""
              children[1]: Text[37,38] value="\n"
              children[2]: Text[44,45] value="!"
              children[3]: Text[45,46] value="\n"
              children[4]: Break[56,58]
              children[5]: Text[65,66] value="["
```

## prints {"mode":"beautify"}: code

```
> 0) 0) "
>       *
>       a

***

> 0) 0) "
>       !
>       \
>       [
```

## prints {"mode":"copy"}: code

```
>0)   0) "
>     *
a

***

>0)   0) "
>     !
>         \
>      [

```
