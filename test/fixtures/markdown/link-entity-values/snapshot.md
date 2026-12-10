## tokenizes: tokens

```
enter:paragraph[0,29] enter:chunk-text[0,28] enter:link[0,28] enter:label-link[0,3] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,2] enter:chunk-text[1,2] enter:data[1,2] exit:data[1,2] exit:chunk-text[1,2] exit:label-text[1,2] enter:label-marker[2,3] exit:label-marker[2,3] exit:label-link[0,3] enter:resource[3,28] enter:resource-destination[4,15] exit:resource-destination[4,15] enter:resource-title[17,26] exit:resource-title[17,26] exit:resource[3,28] exit:link[0,28] exit:chunk-text[0,28] exit:paragraph[0,29] enter:line-ending-blank[29,30] exit:line-ending-blank[29,30] enter:paragraph[30,49] enter:chunk-text[30,48] enter:label-image[30,48] enter:label-marker[30,31] exit:label-marker[30,31] enter:label-link[31,34] enter:label-marker[31,32] exit:label-marker[31,32] enter:label-text[32,33] enter:chunk-text[32,33] enter:data[32,33] exit:data[32,33] exit:chunk-text[32,33] exit:label-text[32,33] enter:label-marker[33,34] exit:label-marker[33,34] exit:label-link[31,34] enter:resource[34,48] enter:resource-destination[36,39] exit:resource-destination[36,39] enter:resource-title[42,46] exit:resource-title[42,46] exit:resource[34,48] exit:label-image[30,48] exit:chunk-text[30,48] exit:paragraph[30,49] end=49
```

## parses: tree

```
Root[0,49]
  children[0]: Paragraph[0,29]
    children: Link[0,28] url[4,15] title[17,26]
      children: Text[1,2] value="x"
  children[1]: Paragraph[30,49]
    children: Image[30,48] url[36,39] title[42,46]
      children: Text[32,33] value="x"
```

## prints {"mode":"minify"}: code

```
[x](a&amp;amp;b "&amp;amp;")

![x](<a b> 'a"b')
```

## prints {"mode":"beautify"}: code

```
[x](a&amp;amp;b "&amp;amp;")

![x](<a b> 'a"b')
```
