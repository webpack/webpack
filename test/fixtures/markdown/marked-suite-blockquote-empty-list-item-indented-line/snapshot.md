## tokenizes: tokens

```
enter:block-quote[0,4] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] exit:block-quote[0,4] enter:paragraph[4,8] enter:chunk-text[4,7] enter:data[4,7] exit:data[4,7] exit:chunk-text[4,7] exit:paragraph[4,8] enter:line-ending-blank[8,9] exit:line-ending-blank[8,9] enter:block-quote[9,14] enter:block-quote-prefix[9,11] exit:block-quote-prefix[9,11] enter:chunk-text[11,13] enter:data[11,13] exit:data[11,13] exit:chunk-text[11,13] exit:block-quote[9,14] enter:paragraph[14,18] enter:chunk-text[14,17] enter:data[14,17] exit:data[14,17] exit:chunk-text[14,17] exit:paragraph[14,18] enter:line-ending-blank[18,19] exit:line-ending-blank[18,19] enter:block-quote[19,25] enter:block-quote-prefix[19,21] exit:block-quote-prefix[19,21] enter:chunk-text[21,24] enter:data[21,24] exit:data[21,24] exit:chunk-text[21,24] exit:block-quote[19,25] enter:paragraph[25,29] enter:chunk-text[25,28] enter:data[25,28] exit:data[25,28] exit:chunk-text[25,28] exit:paragraph[25,29] enter:line-ending-blank[29,30] exit:line-ending-blank[29,30] enter:block-quote[30,36] enter:block-quote-prefix[30,32] exit:block-quote-prefix[30,32] enter:chunk-text[32,35] enter:data[32,35] exit:data[32,35] exit:chunk-text[32,35] exit:block-quote[30,36] enter:paragraph[36,41] enter:chunk-text[36,40] enter:data[36,40] exit:data[36,40] exit:chunk-text[36,40] exit:paragraph[36,41] end=41
```

## parses: tree

```
Root[0,41]
  children[0]: Blockquote[0,4]
    children: List[2,4]
      children: ListItem[2,4]
  children[1]: Paragraph[4,8]
    children: Text[6,7] value="a"
  children[2]: Blockquote[9,14]
    children: List[11,14]
      children: ListItem[11,14]
  children[3]: Paragraph[14,18]
    children: Text[16,17] value="b"
  children[4]: Blockquote[19,25]
    children: List[21,25]
      children: ListItem[21,25]
  children[5]: Paragraph[25,29]
    children: Text[27,28] value="c"
  children[6]: Blockquote[30,36]
    children: List[32,36] value=1 ordered
      children: ListItem[32,36]
  children[7]: Paragraph[36,41]
    children: Text[39,40] value="d"
```

## prints {"mode":"beautify"}: code

```
> - 

a

> - 

b

> - 

c

> 1. 

d
```

## prints {"mode":"copy"}: code

```
> -
  a

> - 
  b

> -  
  c

> 1.	
   d

```
