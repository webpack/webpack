## tokenizes: tokens

```
enter:paragraph[0,13] enter:chunk-text[0,12] enter:data[0,12] exit:data[0,12] exit:chunk-text[0,12] exit:paragraph[0,13] enter:line-ending-blank[13,14] exit:line-ending-blank[13,14] enter:paragraph[14,29] enter:chunk-text[14,28] enter:label-image[14,28] enter:label-marker[14,15] exit:label-marker[14,15] enter:label-link[15,24] enter:label-marker[15,16] exit:label-marker[15,16] enter:label-text[16,23] enter:chunk-text[16,23] enter:data[16,23] exit:data[16,23] exit:chunk-text[16,23] exit:label-text[16,23] enter:label-marker[23,24] exit:label-marker[23,24] exit:label-link[15,24] enter:resource[24,28] enter:resource-destination[25,27] exit:resource-destination[25,27] exit:resource[24,28] exit:label-image[14,28] exit:chunk-text[14,28] exit:paragraph[14,29] enter:line-ending-blank[29,30] exit:line-ending-blank[29,30] enter:paragraph[30,50] enter:chunk-text[30,49] enter:link[30,49] enter:label-link[30,45] enter:label-marker[30,31] exit:label-marker[30,31] enter:label-text[31,44] enter:chunk-text[31,44] enter:data[31,44] exit:data[31,44] exit:chunk-text[31,44] exit:label-text[31,44] enter:label-marker[44,45] exit:label-marker[44,45] exit:label-link[30,45] enter:resource[45,49] enter:resource-destination[46,48] exit:resource-destination[46,48] exit:resource[45,49] exit:link[30,49] exit:chunk-text[30,49] exit:paragraph[30,50] end=50
```

## parses: tree

```
Root[0,50]
  children[0]: Paragraph[0,13]
    children: Text[0,12] value="[https://a.b"
  children[1]: Paragraph[14,29]
    children: Image[14,28] url[25,27]
      children: Text[16,23] value="www.a.b"
  children[2]: Paragraph[30,50]
    children: Link[30,49] url[46,48]
      children: Text[31,44] value="a https://c.d"
```

## prints {"mode":"beautify"}: code

```
[https://a.b

![www.a.b](/i)

[a https://c.d](/u)
```

## prints {"mode":"copy"}: code

```
[https://a.b

![www.a.b](/i)

[a https://c.d](/u)

```
