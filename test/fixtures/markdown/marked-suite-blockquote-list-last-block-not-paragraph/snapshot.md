## tokenizes: tokens

```
enter:block-quote[0,7] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,6] enter:data[2,6] exit:data[2,6] exit:chunk-text[2,6] exit:block-quote[0,7] enter:paragraph[7,9] enter:chunk-text[7,8] enter:data[7,8] exit:data[7,8] exit:chunk-text[7,8] exit:paragraph[7,9] enter:line-ending-blank[9,10] exit:line-ending-blank[9,10] enter:block-quote[10,17] enter:block-quote-prefix[10,12] exit:block-quote-prefix[10,12] enter:chunk-text[12,16] enter:data[12,16] exit:data[12,16] exit:chunk-text[12,16] exit:block-quote[10,17] enter:paragraph[17,19] enter:chunk-text[17,18] enter:data[17,18] exit:data[17,18] exit:chunk-text[17,18] exit:paragraph[17,19] enter:line-ending-blank[19,20] exit:line-ending-blank[19,20] enter:block-quote[20,35] enter:block-quote-prefix[20,22] exit:block-quote-prefix[20,22] enter:chunk-text[22,25] enter:data[22,25] exit:data[22,25] exit:chunk-text[22,25] enter:block-quote-prefix[26,27] exit:block-quote-prefix[26,27] enter:block-quote-prefix[28,30] exit:block-quote-prefix[28,30] enter:chunk-text[30,34] enter:data[30,34] exit:data[30,34] exit:chunk-text[30,34] exit:block-quote[20,35] enter:paragraph[35,37] enter:chunk-text[35,36] enter:data[35,36] exit:data[35,36] exit:chunk-text[35,36] exit:paragraph[35,37] enter:line-ending-blank[37,38] exit:line-ending-blank[37,38] enter:block-quote[38,48] enter:block-quote-prefix[38,40] exit:block-quote-prefix[38,40] enter:chunk-text[40,47] enter:data[40,47] exit:data[40,47] exit:chunk-text[40,47] exit:block-quote[38,48] enter:paragraph[48,52] enter:chunk-text[48,51] enter:data[48,51] exit:data[48,51] exit:chunk-text[48,51] exit:paragraph[48,52] end=52
```

## parses: tree

```
Root[0,52]
  children[0]: Blockquote[0,7]
    children: List[2,7]
      children: ListItem[2,7]
        children: List[4,7]
          children: ListItem[4,7]
  children[1]: Paragraph[7,9]
    children: Text[7,8] value="b"
  children[2]: Blockquote[10,17]
    children: List[12,17]
      children: ListItem[12,17]
        children: Blockquote[14,17]
  children[3]: Paragraph[17,19]
    children: Text[17,18] value="b"
  children[4]: Blockquote[20,35]
    children: List[22,35]
      children: ListItem[22,35] spread
        children[0]: Paragraph[24,26]
          children: Text[24,25] value="a"
        children[1]: List[32,35]
          children: ListItem[32,35]
  children[5]: Paragraph[35,37]
    children: Text[35,36] value="b"
  children[6]: Blockquote[38,48]
    children: List[40,48]
      children: ListItem[40,48]
        children: Html[42,48] value="<div>\n"
  children[7]: Paragraph[48,52]
    children: Text[50,51] value="b"
```

## prints {"mode":"beautify"}: code

```
> - - 

b

> * >

b

> - a
>   
>   - 

b

> - <div>

b

```

## prints {"mode":"copy"}: code

```
> - -	
b

> * >	
b

> - a
>
>   - 
b

> - <div>
  b

```
