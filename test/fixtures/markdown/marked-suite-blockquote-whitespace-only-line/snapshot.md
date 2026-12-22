## tokenizes: tokens

```
enter:block-quote[0,8] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] enter:block-quote-prefix[4,6] exit:block-quote-prefix[4,6] enter:chunk-text[6,7] enter:data[6,7] exit:data[6,7] exit:chunk-text[6,7] exit:block-quote[0,8] enter:paragraph[8,10] enter:chunk-text[8,9] enter:data[8,9] exit:data[8,9] exit:chunk-text[8,9] exit:paragraph[8,10] enter:line-ending-blank[10,11] exit:line-ending-blank[10,11] enter:block-quote[11,20] enter:block-quote-prefix[11,13] exit:block-quote-prefix[11,13] enter:chunk-text[13,14] enter:data[13,14] exit:data[13,14] exit:chunk-text[13,14] enter:block-quote-prefix[15,17] exit:block-quote-prefix[15,17] enter:chunk-text[17,19] enter:data[17,19] exit:data[17,19] exit:chunk-text[17,19] exit:block-quote[11,20] enter:paragraph[20,22] enter:chunk-text[20,21] enter:data[20,21] exit:data[20,21] exit:chunk-text[20,21] exit:paragraph[20,22] end=22
```

## parses: tree

```
Root[0,22]
  children[0]: Blockquote[0,8]
    children: Paragraph[2,4]
      children: Text[2,3] value="a"
  children[1]: Paragraph[8,10]
    children: Text[8,9] value="b"
  children[2]: Blockquote[11,20]
    children: Paragraph[13,15]
      children: Text[13,14] value="c"
  children[3]: Paragraph[20,22]
    children: Text[20,21] value="d"
```

## prints {"mode":"beautify"}: code

```
> a

b

> c

d
```

## prints {"mode":"copy"}: code

```
> a
>  
b

> c
>   
d

```
