## tokenizes: tokens

```
enter:paragraph[0,20] enter:chunk-text[0,19] enter:data[0,1] exit:data[0,1] enter:label-image[1,13] enter:label-marker[1,2] exit:label-marker[1,2] enter:label-link[2,7] enter:label-marker[2,3] exit:label-marker[2,3] enter:label-text[3,6] enter:chunk-text[3,6] enter:data[3,6] exit:data[3,6] exit:chunk-text[3,6] exit:label-text[3,6] enter:label-marker[6,7] exit:label-marker[6,7] exit:label-link[2,7] enter:resource[7,13] enter:resource-destination[8,12] exit:resource-destination[8,12] exit:resource[7,13] exit:label-image[1,13] enter:data[13,14] exit:data[13,14] enter:data[14,19] exit:data[14,19] exit:chunk-text[0,19] exit:paragraph[0,20] enter:line-ending-blank[20,21] exit:line-ending-blank[20,21] enter:paragraph[21,35] enter:chunk-text[21,34] enter:data[21,34] exit:data[21,34] exit:chunk-text[21,34] exit:paragraph[21,35] end=35
```

## parses: tree

```
Root[0,35]
  children[0]: Paragraph[0,20]
    children: LinkReference[0,19] name="ref" value="ref"
      children: Image[1,13] url[8,12]
        children: Text[3,6] value="img"
  children[1]: Definition[21,35] name="ref" value="ref" url[28,34]
```

## prints {"mode":"beautify"}: code

```
[![img](url[)][ref]

[ref]: /outer
```

## prints {"mode":"copy"}: code

```
[![img](url[)][ref]

[ref]: /outer

```
