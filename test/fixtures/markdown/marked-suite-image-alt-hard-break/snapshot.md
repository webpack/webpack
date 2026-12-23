## tokenizes: tokens

```
enter:paragraph[0,19] enter:chunk-text[0,18] enter:label-image[0,18] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-link[1,11] enter:label-marker[1,2] exit:label-marker[1,2] enter:label-text[2,10] enter:chunk-text[2,10] enter:data[2,5] exit:data[2,5] enter:hard-break-escape[5,7] exit:hard-break-escape[5,7] enter:data[7,10] exit:data[7,10] exit:chunk-text[2,10] exit:label-text[2,10] enter:label-marker[10,11] exit:label-marker[10,11] exit:label-link[1,11] enter:resource[11,18] enter:resource-destination[12,17] exit:resource-destination[12,17] exit:resource[11,18] exit:label-image[0,18] exit:chunk-text[0,18] exit:paragraph[0,19] enter:line-ending-blank[19,20] exit:line-ending-blank[19,20] enter:paragraph[20,40] enter:chunk-text[20,39] enter:label-image[20,39] enter:label-marker[20,21] exit:label-marker[20,21] enter:label-link[21,32] enter:label-marker[21,22] exit:label-marker[21,22] enter:label-text[22,31] enter:chunk-text[22,31] enter:data[22,25] exit:data[22,25] enter:hard-break-trailing[25,28] exit:hard-break-trailing[25,28] enter:data[28,31] exit:data[28,31] exit:chunk-text[22,31] exit:label-text[22,31] enter:label-marker[31,32] exit:label-marker[31,32] exit:label-link[21,32] enter:resource[32,39] enter:resource-destination[33,38] exit:resource-destination[33,38] exit:resource[32,39] exit:label-image[20,39] exit:chunk-text[20,39] exit:paragraph[20,40] enter:line-ending-blank[40,41] exit:line-ending-blank[40,41] enter:paragraph[41,58] enter:chunk-text[41,57] enter:data[41,42] exit:data[41,42] enter:data[42,46] exit:data[42,46] enter:hard-break-escape[46,48] exit:hard-break-escape[46,48] enter:data[48,52] exit:data[48,52] enter:data[52,57] exit:data[52,57] exit:chunk-text[41,57] exit:paragraph[41,58] enter:line-ending-blank[58,59] exit:line-ending-blank[58,59] enter:paragraph[59,72] enter:chunk-text[59,71] enter:data[59,71] exit:data[59,71] exit:chunk-text[59,71] exit:paragraph[59,72] end=72
```

## parses: tree

```
Root[0,72]
  children[0]: Paragraph[0,19]
    children: Image[0,18] url[12,17]
      children[0]: Text[2,5] value="foo"
      children[1]: Break[5,7]
      children[2]: Text[7,10] value="bar"
  children[1]: Paragraph[20,40]
    children: Image[20,39] url[33,38]
      children[0]: Text[22,25] value="foo"
      children[1]: Break[25,28]
      children[2]: Text[28,31] value="bar"
  children[2]: Paragraph[41,58]
    children: ImageReference[41,57] name="ref" value="ref"
      children[0]: Text[43,46] value="foo"
      children[1]: Break[46,48]
      children[2]: Text[48,51] value="bar"
  children[3]: Definition[59,72] name="ref" value="ref" url[66,71]
```

## prints {"mode":"beautify"}: code

```
![foo\
bar](a.png)

![foo\
bar](b.png)

![foo\
bar][ref]

[ref]: c.png
```

## prints {"mode":"copy"}: code

```
![foo\
bar](a.png)

![foo  
bar](b.png)

![foo\
bar][ref]

[ref]: c.png

```
