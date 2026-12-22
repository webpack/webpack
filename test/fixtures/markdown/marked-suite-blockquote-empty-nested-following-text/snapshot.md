## tokenizes: tokens

```
enter:block-quote[0,3] enter:block-quote-prefix[0,1] exit:block-quote-prefix[0,1] enter:chunk-text[1,2] enter:data[1,2] exit:data[1,2] exit:chunk-text[1,2] exit:block-quote[0,3] enter:paragraph[3,8] enter:chunk-text[3,7] enter:data[3,7] exit:data[3,7] exit:chunk-text[3,7] exit:paragraph[3,8] enter:line-ending-blank[8,9] exit:line-ending-blank[8,9] enter:block-quote[9,13] enter:block-quote-prefix[9,10] exit:block-quote-prefix[9,10] enter:chunk-text[10,12] enter:data[10,12] exit:data[10,12] exit:chunk-text[10,12] exit:block-quote[9,13] enter:paragraph[13,18] enter:chunk-text[13,17] enter:data[13,17] exit:data[13,17] exit:chunk-text[13,17] exit:paragraph[13,18] enter:line-ending-blank[18,19] exit:line-ending-blank[18,19] enter:block-quote[19,30] enter:block-quote-prefix[19,21] exit:block-quote-prefix[19,21] enter:chunk-text[21,26] enter:data[21,26] exit:data[21,26] exit:chunk-text[21,26] enter:block-quote-prefix[27,28] exit:block-quote-prefix[27,28] enter:chunk-text[28,29] enter:data[28,29] exit:data[28,29] exit:chunk-text[28,29] exit:block-quote[19,30] enter:paragraph[30,35] enter:chunk-text[30,34] enter:data[30,34] exit:data[30,34] exit:chunk-text[30,34] exit:paragraph[30,35] enter:line-ending-blank[35,36] exit:line-ending-blank[35,36] enter:block-quote[36,39] enter:block-quote-prefix[36,37] exit:block-quote-prefix[36,37] enter:chunk-text[37,38] enter:data[37,38] exit:data[37,38] exit:chunk-text[37,38] exit:block-quote[36,39] enter:paragraph[39,44] enter:chunk-text[39,43] enter:data[39,43] exit:data[39,43] exit:chunk-text[39,43] exit:paragraph[39,44] enter:block-quote[44,51] enter:block-quote-prefix[44,46] exit:block-quote-prefix[44,46] enter:chunk-text[46,50] enter:data[46,50] exit:data[46,50] exit:chunk-text[46,50] exit:block-quote[44,51] end=51
```

## parses: tree

```
Root[0,51]
  children[0]: Blockquote[0,3]
    children: Blockquote[1,3]
  children[1]: Paragraph[3,8]
    children: Text[3,7] value="text"
  children[2]: Blockquote[9,13]
    children: Blockquote[10,13]
      children: Blockquote[11,13]
  children[3]: Paragraph[13,18]
    children: Text[13,17] value="text"
  children[4]: Blockquote[19,30]
    children[0]: Paragraph[21,27]
      children: Text[21,26] value="quote"
    children[1]: Blockquote[28,30]
  children[5]: Paragraph[30,35]
    children: Text[30,34] value="text"
  children[6]: Blockquote[36,39]
    children: Blockquote[37,39]
  children[7]: Paragraph[39,44]
    children: Text[39,43] value="text"
  children[8]: Blockquote[44,51]
    children: Paragraph[46,51]
      children: Text[46,50] value="more"
```

## prints {"mode":"beautify"}: code

```
> >

text

> > >

text

> quote
>
> >

text

> >

text

> more
```

## prints {"mode":"copy"}: code

```
>>
text

>>>
text

> quote
>>
text

>>
text
> more

```
