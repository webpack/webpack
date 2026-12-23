## tokenizes: tokens

```
enter:paragraph[0,33] enter:chunk-text[0,32] enter:label-image[0,13] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-link[1,3] enter:label-marker[1,2] exit:label-marker[1,2] enter:label-text[2,2] exit:label-text[2,2] enter:label-marker[2,3] exit:label-marker[2,3] exit:label-link[1,3] enter:resource[3,13] enter:resource-destination[4,12] exit:resource-destination[4,12] exit:resource[3,13] exit:label-image[0,13] enter:data[13,18] exit:data[13,18] enter:label-image[18,31] enter:label-marker[18,19] exit:label-marker[18,19] enter:label-link[19,21] enter:label-marker[19,20] exit:label-marker[19,20] enter:label-text[20,20] exit:label-text[20,20] enter:label-marker[20,21] exit:label-marker[20,21] exit:label-link[19,21] enter:resource[21,31] enter:resource-destination[22,30] exit:resource-destination[22,30] exit:resource[21,31] exit:label-image[18,31] enter:data[31,32] exit:data[31,32] exit:chunk-text[0,32] exit:paragraph[0,33] enter:line-ending-blank[33,34] exit:line-ending-blank[33,34] enter:paragraph[34,73] enter:chunk-text[34,72] enter:label-image[34,50] enter:label-marker[34,35] exit:label-marker[34,35] enter:label-link[35,40] enter:label-marker[35,36] exit:label-marker[35,36] enter:label-text[36,39] enter:chunk-text[36,39] enter:data[36,39] exit:data[36,39] exit:chunk-text[36,39] exit:label-text[36,39] enter:label-marker[39,40] exit:label-marker[39,40] exit:label-link[35,40] enter:resource[40,50] enter:resource-destination[41,49] exit:resource-destination[41,49] exit:resource[40,50] exit:label-image[34,50] enter:data[50,55] exit:data[50,55] enter:label-image[55,71] enter:label-marker[55,56] exit:label-marker[55,56] enter:label-link[56,61] enter:label-marker[56,57] exit:label-marker[56,57] enter:label-text[57,60] enter:chunk-text[57,60] enter:data[57,60] exit:data[57,60] exit:chunk-text[57,60] exit:label-text[57,60] enter:label-marker[60,61] exit:label-marker[60,61] exit:label-link[56,61] enter:resource[61,71] enter:resource-destination[62,70] exit:resource-destination[62,70] exit:resource[61,71] exit:label-image[55,71] enter:data[71,72] exit:data[71,72] exit:chunk-text[34,72] exit:paragraph[34,73] end=73
```

## parses: tree

```
Root[0,73]
  children[0]: Paragraph[0,33]
    children[0]: Image[0,13] url[4,12]
    children[1]: Text[13,18] value=" (or "
    children[2]: Image[18,31] url[22,30]
    children[3]: Text[31,32] value=")"
  children[1]: Paragraph[34,73]
    children[0]: Image[34,50] url[41,49]
      children: Text[36,39] value="one"
    children[1]: Text[50,55] value=" (or "
    children[2]: Image[55,71] url[62,70]
      children: Text[57,60] value="two"
    children[3]: Text[71,72] value=")"
```

## prints {"mode":"beautify"}: code

```
![](img1.svg) (or ![](img2.svg))

![one](img1.svg) (or ![two](img2.svg))
```

## prints {"mode":"copy"}: code

```
![](img1.svg) (or ![](img2.svg))

![one](img1.svg) (or ![two](img2.svg))

```
