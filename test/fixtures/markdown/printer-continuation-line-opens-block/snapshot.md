## tokenizes: tokens

```
enter:paragraph[0,12] enter:chunk-text[0,11] enter:data[0,6] exit:data[0,6] enter:html-text[6,11] exit:html-text[6,11] exit:chunk-text[0,11] exit:paragraph[0,12] enter:line-ending-blank[12,13] exit:line-ending-blank[12,13] enter:block-quote[13,30] enter:block-quote-prefix[13,14] exit:block-quote-prefix[13,14] enter:chunk-text[14,15] enter:data[14,15] exit:data[14,15] exit:chunk-text[14,15] enter:chunk-text[16,29] enter:data[16,20] exit:data[16,20] enter:html-text[20,29] exit:html-text[20,29] exit:chunk-text[16,29] exit:block-quote[13,30] enter:line-ending-blank[30,31] exit:line-ending-blank[30,31] enter:paragraph[31,43] enter:chunk-text[31,42] enter:emphasis[31,42] enter:attention-sequence[31,32] exit:attention-sequence[31,32] enter:chunk-text[32,41] enter:data[32,41] exit:data[32,41] exit:chunk-text[32,41] enter:attention-sequence[41,42] exit:attention-sequence[41,42] exit:emphasis[31,42] exit:chunk-text[31,42] exit:paragraph[31,43] enter:line-ending-blank[43,44] exit:line-ending-blank[43,44] enter:paragraph[44,56] enter:chunk-text[44,55] enter:data[44,55] exit:data[44,55] exit:chunk-text[44,55] exit:paragraph[44,56] end=56
```

## parses: tree

```
Root[0,56]
  children[0]: Paragraph[0,12]
    children[0]: Text[0,1] value="a"
    children[1]: Text[1,2] value="\n"
    children[2]: Html[6,11] value="<!-->"
  children[1]: Blockquote[13,30]
    children: Paragraph[14,30]
      children[0]: Text[14,15] value="b"
      children[1]: Text[15,16] value="\n"
      children[2]: Html[20,29] value="<summary>"
  children[2]: Paragraph[31,43]
    children: Emphasis[31,42]
      children[0]: Text[32,33] value="c"
      children[1]: Text[33,34] value="\n"
      children[2]: Text[38,41] value="~~~"
  children[3]: Paragraph[44,56]
    children[0]: Text[44,48] value="[d]:"
    children[1]: Text[48,49] value="\n"
    children[2]: Text[53,55] value="<p"
```

## prints {"mode":"beautify"}: code

```
a
    <!-->

> b
>     <summary>

*c
    ~~~*

[d]:
    <p

```

## prints {"mode":"copy"}: code

```
a
    <!-->

>b
    <summary>

*c
    ~~~*

[d]:
    <p

```
