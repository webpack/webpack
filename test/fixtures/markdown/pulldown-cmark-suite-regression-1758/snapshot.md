## tokenizes: tokens

```
enter:paragraph[0,13] enter:chunk-text[0,12] enter:link[0,12] enter:label-link[0,6] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,5] enter:chunk-text[1,5] enter:data[1,5] exit:data[1,5] exit:chunk-text[1,5] exit:label-text[1,5] enter:label-marker[5,6] exit:label-marker[5,6] exit:label-link[0,6] enter:resource[6,12] enter:resource-destination[8,11] exit:resource-destination[8,11] exit:resource[6,12] exit:link[0,12] exit:chunk-text[0,12] exit:paragraph[0,13] enter:line-ending-blank[13,14] exit:line-ending-blank[13,14] enter:block-quote[14,31] enter:block-quote-prefix[14,16] exit:block-quote-prefix[14,16] enter:chunk-text[16,23] enter:data[16,23] exit:data[16,23] exit:chunk-text[16,23] enter:block-quote-prefix[24,26] exit:block-quote-prefix[24,26] enter:chunk-text[26,30] enter:data[26,30] exit:data[26,30] exit:chunk-text[26,30] exit:block-quote[14,31] end=31
```

## parses: tree

```
Root[0,31]
  children[0]: Paragraph[0,13]
    children: Link[0,12] url[8,11]
      children: Text[1,5] value="link"
  children[1]: Blockquote[14,31]
    children: Paragraph[16,31]
      children: Link[16,30] url[26,29]
        children: Text[17,21] value="link"
```

## prints {"mode":"beautify"}: code

```
[link](foo)

> [link](foo)
```

## prints {"mode":"copy"}: code

```
[link](
foo)

> [link](
> foo)

```
