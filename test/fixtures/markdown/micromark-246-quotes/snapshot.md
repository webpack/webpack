## tokenizes: tokens

```
length 1671, sha256 7990fe61829a3d96
enter:block-quote[0,39] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] enter:line-ending-blank[4,5] exit:line-endi
…
t:block-quote-prefix[35,37] enter:chunk-text[37,38] enter:data[37,38] exit:data[37,38] exit:chunk-text[37,38] exit:block-quote[0,39] enter:line-ending-blank[39,40] exit:line-ending-blank[39,40] end=40
```

## parses: tree

```
length 814, sha256 173f4db28b284710
Root[0,40]
  children[0]: Blockquote[0,4]
    children: Paragraph[2,4]
      children: Text[2,3] value="a"
  children[1]: Blockquote[5,9]
    children: Paragraph[7,9]
      children: Text[7,8] value="
…
hildren[6]: Blockquote[30,34]
    children: Paragraph[32,34]
      children: Text[32,33] value="a"
  children[7]: Blockquote[35,39]
    children: Paragraph[37,39]
      children: Text[37,38] value="a"
```

## prints {"mode":"beautify"}: code

```
> a

> a

> a

> a

> a

> a

> a

> a
```

## prints {"mode":"copy"}: code

```
> a

> a

> a

> a

> a

> a

> a

> a


```
