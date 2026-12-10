## tokenizes: tokens

```
enter:block-quote[0,56] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,55] enter:data[2,17] exit:data[2,17] enter:link[17,54] enter:label-link[17,23] enter:label-marker[17,18] exit:label-marker[17,18] enter:label-text[18,22] enter:chunk-text[18,22] enter:data[18,22] exit:data[18,22] exit:chunk-text[18,22] exit:label-text[18,22] enter:label-marker[22,23] exit:label-marker[22,23] exit:label-link[17,23] enter:resource[23,54] enter:resource-destination[24,43] exit:resource-destination[24,43] enter:resource-title[45,52] exit:resource-title[45,52] exit:resource[23,54] exit:link[17,54] enter:data[54,55] exit:data[54,55] exit:chunk-text[2,55] exit:block-quote[0,56] enter:line-ending-blank[56,57] exit:line-ending-blank[56,57] enter:paragraph[57,75] enter:chunk-text[57,74] enter:label-image[57,74] enter:label-marker[57,58] exit:label-marker[57,58] enter:label-link[58,63] enter:label-marker[58,59] exit:label-marker[58,59] enter:label-text[59,62] enter:chunk-text[59,62] enter:data[59,62] exit:data[59,62] exit:chunk-text[59,62] exit:label-text[59,62] enter:label-marker[62,63] exit:label-marker[62,63] exit:label-link[58,63] enter:resource[63,74] enter:resource-destination[64,73] exit:resource-destination[64,73] exit:resource[63,74] exit:label-image[57,74] exit:chunk-text[57,74] exit:paragraph[57,75] end=75
```

## parses: tree

```
Root[0,75]
  children[0]: Blockquote[0,56]
    children: Paragraph[2,56]
      children[0]: Text[2,17] value="A quote with a "
      children[1]: Link[17,54] url[24,43] title[45,52]
        children: Text[18,22] value="link"
      children[2]: Text[54,55] value="."
  children[1]: Paragraph[57,75]
    children: Image[57,74] url[64,73]
      children: Text[59,62] value="alt"
```

## prints {"mode":"minify"}: code

```
> A quote with a [link](https://example.com "Example").

![alt](./img.png)
```

## prints {"mode":"beautify"}: code

```
> A quote with a [link](https://example.com "Example").

![alt](./img.png)
```
