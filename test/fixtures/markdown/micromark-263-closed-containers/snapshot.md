## tokenizes: tokens

```
length 4170, sha256 853c09eaf840e684
enter:block-quote[0,223] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,26] enter:data[2,15] exit:data[2,15] enter:emphasis[15,25] enter:attention-sequence[15,16] exit:a
…
equence[220,221] exit:emphasis[211,221] enter:data[221,222] exit:data[221,222] exit:chunk-text[198,222] exit:block-quote[0,223] enter:line-ending-blank[223,224] exit:line-ending-blank[223,224] end=224
```

## parses: tree

```
length 1983, sha256 b350c89287d7a6e7
Root[0,224]
  children[0]: Blockquote[0,27]
    children: Paragraph[2,27]
      children[0]: Text[2,15] value="A quote with "
      children[1]: Emphasis[15,25]
        children: Text[16,24] value="em
…
ragraph[198,223]
      children[0]: Text[198,211] value="A quote with "
      children[1]: Emphasis[211,221]
        children: Text[212,220] value="emphasis"
      children[2]: Text[221,222] value="."
```

## prints {"mode":"beautify"}: code

```
> A quote with *emphasis*.

> A quote with *emphasis*.

> A quote with *emphasis*.

> A quote with *emphasis*.

> A quote with *emphasis*.

> A quote with *emphasis*.

> A quote with *emphasis*.

> A quote with *emphasis*.
```

## prints {"mode":"copy"}: code

```
> A quote with *emphasis*.

> A quote with *emphasis*.

> A quote with *emphasis*.

> A quote with *emphasis*.

> A quote with *emphasis*.

> A quote with *emphasis*.

> A quote with *emphasis*.

> A quote with *emphasis*.


```
