## tokenizes: tokens

```
enter:paragraph[0,19] enter:chunk-text[0,18] enter:link[0,18] enter:label-link[0,6] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,5] enter:chunk-text[1,5] enter:data[1,5] exit:data[1,5] exit:chunk-text[1,5] exit:label-text[1,5] enter:label-marker[5,6] exit:label-marker[5,6] exit:label-link[0,6] enter:resource[6,18] enter:resource-destination[7,10] exit:resource-destination[7,10] enter:resource-title[12,15] exit:resource-title[12,15] exit:resource[6,18] exit:link[0,18] exit:chunk-text[0,18] exit:paragraph[0,19] enter:line-ending-blank[19,20] exit:line-ending-blank[19,20] enter:block-quote[20,45] enter:block-quote-prefix[20,22] exit:block-quote-prefix[20,22] enter:chunk-text[22,32] enter:data[22,32] exit:data[22,32] exit:chunk-text[22,32] enter:block-quote-prefix[33,35] exit:block-quote-prefix[33,35] enter:chunk-text[35,40] enter:data[35,40] exit:data[35,40] exit:chunk-text[35,40] enter:block-quote-prefix[41,43] exit:block-quote-prefix[41,43] enter:chunk-text[43,44] enter:data[43,44] exit:data[43,44] exit:chunk-text[43,44] exit:block-quote[20,45] end=45
```

## parses: tree

```
Root[0,45]
  children[0]: Paragraph[0,19]
    children: Link[0,18] url[7,10] title[12,15]
      children: Text[1,5] value="link"
  children[1]: Blockquote[20,45]
    children: Paragraph[22,45]
      children: Link[22,44] url[29,32] title[36,39]
        children: Text[23,27] value="link"
```

## prints {"mode":"beautify"}: code

```
[link](foo "bar")

> [link](foo "bar")
```

## prints {"mode":"copy"}: code

```
[link](foo
"bar"
)

> [link](foo
> "bar"
> )

```
