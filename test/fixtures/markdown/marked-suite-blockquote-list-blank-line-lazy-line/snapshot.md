## tokenizes: tokens

```
enter:block-quote[0,20] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,7] enter:data[2,7] exit:data[2,7] exit:chunk-text[2,7] enter:block-quote-prefix[8,10] exit:block-quote-prefix[8,10] enter:chunk-text[10,13] enter:data[10,13] exit:data[10,13] exit:chunk-text[10,13] enter:block-quote-prefix[14,16] exit:block-quote-prefix[14,16] enter:chunk-text[16,19] enter:data[16,19] exit:data[16,19] exit:chunk-text[16,19] exit:block-quote[0,20] enter:paragraph[20,24] enter:chunk-text[20,23] enter:data[20,23] exit:data[20,23] exit:chunk-text[20,23] exit:paragraph[20,24] enter:line-ending-blank[24,25] exit:line-ending-blank[24,25] enter:block-quote[25,45] enter:block-quote-prefix[25,27] exit:block-quote-prefix[25,27] enter:chunk-text[27,32] enter:data[27,32] exit:data[27,32] exit:chunk-text[27,32] enter:block-quote-prefix[33,35] exit:block-quote-prefix[33,35] enter:chunk-text[35,38] enter:data[35,38] exit:data[35,38] exit:chunk-text[35,38] enter:block-quote-prefix[39,41] exit:block-quote-prefix[39,41] enter:chunk-text[41,44] enter:data[41,44] exit:data[41,44] exit:chunk-text[41,44] exit:block-quote[25,45] enter:paragraph[45,47] enter:chunk-text[45,46] enter:data[45,46] exit:data[45,46] exit:chunk-text[45,46] exit:paragraph[45,47] enter:line-ending-blank[47,48] exit:line-ending-blank[47,48] enter:block-quote[48,62] enter:block-quote-prefix[48,50] exit:block-quote-prefix[48,50] enter:chunk-text[50,55] enter:data[50,55] exit:data[50,55] exit:chunk-text[50,55] enter:block-quote-prefix[56,58] exit:block-quote-prefix[56,58] enter:chunk-text[58,61] enter:data[58,61] exit:data[58,61] exit:chunk-text[58,61] exit:block-quote[48,62] enter:paragraph[62,64] enter:chunk-text[62,63] enter:data[62,63] exit:data[62,63] exit:chunk-text[62,63] exit:paragraph[62,64] enter:line-ending-blank[64,65] exit:line-ending-blank[64,65] enter:block-quote[65,85] enter:block-quote-prefix[65,67] exit:block-quote-prefix[65,67] enter:chunk-text[67,78] enter:data[67,71] exit:data[67,71] enter:data[71,78] exit:data[71,78] exit:chunk-text[67,78] enter:block-quote-prefix[79,81] exit:block-quote-prefix[79,81] enter:chunk-text[81,84] enter:data[81,84] exit:data[81,84] exit:chunk-text[81,84] exit:block-quote[65,85] enter:paragraph[85,87] enter:chunk-text[85,86] enter:data[85,86] exit:data[85,86] exit:chunk-text[85,86] exit:paragraph[85,87] enter:line-ending-blank[87,88] exit:line-ending-blank[87,88] enter:block-quote[88,104] enter:block-quote-prefix[88,90] exit:block-quote-prefix[88,90] enter:chunk-text[90,97] enter:data[90,97] exit:data[90,97] exit:chunk-text[90,97] enter:block-quote-prefix[98,100] exit:block-quote-prefix[98,100] enter:chunk-text[100,103] enter:data[100,103] exit:data[100,103] exit:chunk-text[100,103] exit:block-quote[88,104] enter:paragraph[104,106] enter:chunk-text[104,105] enter:data[104,105] exit:data[104,105] exit:chunk-text[104,105] exit:paragraph[104,106] enter:line-ending-blank[106,107] exit:line-ending-blank[106,107] enter:block-quote[107,123] enter:block-quote-prefix[107,109] exit:block-quote-prefix[107,109] enter:chunk-text[109,116] enter:data[109,116] exit:data[109,116] exit:chunk-text[109,116] enter:block-quote-prefix[117,119] exit:block-quote-prefix[117,119] enter:chunk-text[119,122] enter:data[119,122] exit:data[119,122] exit:chunk-text[119,122] exit:block-quote[107,123] enter:paragraph[123,125] enter:chunk-text[123,124] enter:data[123,124] exit:data[123,124] exit:chunk-text[123,124] exit:paragraph[123,125] end=125
```

## parses: tree

```
Root[0,125]
  children[0]: Blockquote[0,20]
    children: List[2,20]
      children: ListItem[2,20]
        children: Blockquote[4,20]
          children: Paragraph[6,8]
            children: Text[6,7] value="a"
  children[1]: Paragraph[20,24]
    children: Text[22,23] value="b"
  children[2]: Blockquote[25,45]
    children: List[27,45]
      children: ListItem[27,45]
        children: Blockquote[29,45]
          children: Paragraph[31,33]
            children: Text[31,32] value="a"
  children[3]: Paragraph[45,47]
    children: Text[45,46] value="b"
  children[4]: Blockquote[48,62]
    children: List[50,62]
      children: ListItem[50,62]
        children: Blockquote[52,62]
          children: Paragraph[54,56]
            children: Text[54,55] value="a"
  children[5]: Paragraph[62,64]
    children: Text[62,63] value="b"
  children[6]: Blockquote[65,85]
    children: List[67,85]
      children: ListItem[67,85]
        children: Blockquote[69,85]
          children: Definition[71,79] name="x" value="x" url[76,78]
  children[7]: Paragraph[85,87]
    children: Text[85,86] value="b"
  children[8]: Blockquote[88,104]
    children: List[90,104]
      children: ListItem[90,104]
        children: Blockquote[92,104]
          children: List[94,98]
            children: ListItem[94,98]
              children: Paragraph[96,98]
                children: Text[96,97] value="a"
  children[9]: Paragraph[104,106]
    children: Text[104,105] value="b"
  children[10]: Blockquote[107,123]
    children: List[109,123]
      children: ListItem[109,123]
        children: Blockquote[111,123]
          children: Blockquote[113,117]
            children: Paragraph[115,117]
              children: Text[115,116] value="a"
  children[11]: Paragraph[123,125]
    children: Text[123,124] value="b"
```

## prints {"mode":"beautify"}: code

```
> - > a

b

> - > a

b

> - > a

b

> - > [x]: /u

b

> - > - a

b

> - > > a

b
```

## prints {"mode":"copy"}: code

```
> - > a
>   >
>   >
  b

> - > a
>   >
>   >
b

> - > a
>   >
b

> - > [x]: /u
>   >
b

> - > - a
>   >
b

> - > > a
>   >
b

```
