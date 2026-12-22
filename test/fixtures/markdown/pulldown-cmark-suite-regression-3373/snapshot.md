## tokenizes: tokens

```
enter:block-quote[0,24] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,14] enter:data[2,5] exit:data[2,5] enter:data[5,6] exit:data[5,6] enter:data[6,12] exit:data[6,12] enter:data[12,14] exit:data[12,14] exit:chunk-text[2,14] enter:block-quote-prefix[15,17] exit:block-quote-prefix[15,17] enter:chunk-text[17,23] enter:data[17,23] exit:data[17,23] exit:chunk-text[17,23] exit:block-quote[0,24] end=24
```

## parses: tree

```
Root[0,24]
  children: Blockquote[0,24]
    children: Paragraph[2,24]
      children[0]: Text[2,4] value="a "
      children[1]: Html[4,21] value="<![CDATA[x\ny]]>"
      children[2]: Text[21,23] value=" b"
```

## prints {"mode":"beautify"}: code

```
> a <![CDATA[x
> y]]> b

```
