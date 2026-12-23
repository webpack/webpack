## tokenizes: tokens

```
enter:block-quote[0,71] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,11] enter:data[2,4] exit:data[2,4] enter:data[4,11] exit:data[4,11] exit:chunk-text[2,11] enter:chunk-text[12,13] enter:data[12,13] exit:data[12,13] exit:chunk-text[12,13] enter:line-ending-blank[14,15] exit:line-ending-blank[14,15] enter:block-quote-prefix[15,17] exit:block-quote-prefix[15,17] enter:chunk-text[17,26] enter:data[17,19] exit:data[17,19] enter:data[19,26] exit:data[19,26] exit:chunk-text[17,26] enter:chunk-text[27,30] enter:data[27,30] exit:data[27,30] exit:chunk-text[27,30] enter:line-ending-blank[31,32] exit:line-ending-blank[31,32] enter:block-quote-prefix[32,34] exit:block-quote-prefix[32,34] enter:chunk-text[34,51] enter:data[34,36] exit:data[34,36] enter:data[36,51] exit:data[36,51] exit:chunk-text[34,51] enter:chunk-text[52,53] enter:data[52,53] exit:data[52,53] exit:chunk-text[52,53] enter:line-ending-blank[54,55] exit:line-ending-blank[54,55] enter:block-quote-prefix[55,57] exit:block-quote-prefix[55,57] enter:chunk-text[57,68] enter:data[57,61] exit:data[57,61] enter:data[61,68] exit:data[61,68] exit:chunk-text[57,68] enter:chunk-text[69,70] enter:data[69,70] exit:data[69,70] exit:chunk-text[69,70] exit:block-quote[0,71] end=71
```

## parses: tree

```
Root[0,71]
  children[0]: Blockquote[0,14]
    children: List[2,14]
      children: ListItem[2,14]
        children[0]: Definition[4,12] name="x" value="x" url[9,11]
        children[1]: Paragraph[12,14]
          children: Text[12,13] value="b"
  children[1]: Blockquote[15,31]
    children: List[17,31]
      children: ListItem[17,31]
        children[0]: Definition[19,27] name="x" value="x" url[24,26]
        children[1]: Paragraph[27,31]
          children: Text[29,30] value="b"
  children[2]: Blockquote[32,54]
    children: List[34,54]
      children: ListItem[34,54]
        children[0]: Definition[36,52] name="x" value="x" url[41,43] title[45,50]
        children[1]: Paragraph[52,54]
          children: Text[52,53] value="b"
  children[3]: Blockquote[55,71]
    children: List[57,71]
      children: ListItem[57,71]
        children: Blockquote[59,71]
          children[0]: Definition[61,69] name="x" value="x" url[66,68]
          children[1]: Paragraph[69,71]
            children: Text[69,70] value="b"
```

## prints {"mode":"beautify"}: code

```
> - [x]: /u
>   b

> - [x]: /u
>   b

> - [x]: /u "title"
>   b

> - > [x]: /u
>   >
>   > b
```

## prints {"mode":"copy"}: code

```
> - [x]: /u
b

> - [x]: /u
  b

> - [x]: /u "title"
b

> - > [x]: /u
b

```
