## tokenizes: tokens

```
enter:paragraph[0,12] enter:chunk-text[0,11] enter:data[0,11] exit:data[0,11] exit:chunk-text[0,11] exit:paragraph[0,12] enter:line-ending-blank[12,13] exit:line-ending-blank[12,13] enter:paragraph[13,37] enter:chunk-text[13,37] enter:data[13,14] exit:data[13,14] enter:label-image[14,31] enter:label-marker[14,15] exit:label-marker[14,15] enter:label-link[15,21] enter:label-marker[15,16] exit:label-marker[15,16] enter:label-text[16,20] enter:chunk-text[16,20] enter:data[16,20] exit:data[16,20] exit:chunk-text[16,20] exit:label-text[16,20] enter:label-marker[20,21] exit:label-marker[20,21] exit:label-link[15,21] enter:resource[21,31] enter:resource-destination[22,30] exit:resource-destination[22,30] exit:resource[21,31] exit:label-image[14,31] enter:data[31,32] exit:data[31,32] enter:data[32,37] exit:data[32,37] exit:chunk-text[13,37] exit:paragraph[13,37] end=37
```

## parses: tree

```
Root[0,37]
  children[0]: Definition[0,12] name="ref" value="ref" url[7,11]
  children[1]: Paragraph[13,37]
    children: LinkReference[13,37] name="ref" value="ref"
      children: Image[14,31] url[22,30]
        children: Text[16,20] value="moon"
```

## prints {"mode":"beautify"}: code

```
[ref]: /uri

[![moon](moon.jpg)][ref]
```
