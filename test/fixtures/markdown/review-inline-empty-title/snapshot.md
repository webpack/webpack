## tokenizes: tokens

```
enter:block-quote[0,15] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,14] enter:link[2,14] enter:label-link[2,5] enter:label-marker[2,3] exit:label-marker[2,3] enter:label-text[3,4] enter:chunk-text[3,4] enter:data[3,4] exit:data[3,4] exit:chunk-text[3,4] exit:label-text[3,4] enter:label-marker[4,5] exit:label-marker[4,5] exit:label-link[2,5] enter:resource[5,14] enter:resource-destination[6,10] exit:resource-destination[6,10] enter:resource-title[12,12] exit:resource-title[12,12] exit:resource[5,14] exit:link[2,14] exit:chunk-text[2,14] exit:block-quote[0,15] end=15
```

## parses: tree

```
Root[0,15]
  children: Blockquote[0,15]
    children: Paragraph[2,15]
      children: Link[2,14] url[6,10] title[12,12]
        children: Text[3,4] value="x"
```

## prints {"mode":"beautify"}: code

```
> [x](/url "")
```

## prints {"mode":"copy"}: code

```
> [x](/url "")

```
