## tokenizes: tokens

```
enter:paragraph[0,31] enter:chunk-text[0,30] enter:link[0,30] enter:label-link[0,22] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,21] enter:chunk-text[1,21] enter:label-image[1,21] enter:label-marker[1,2] exit:label-marker[1,2] enter:label-link[2,7] enter:label-marker[2,3] exit:label-marker[2,3] enter:label-text[3,6] enter:chunk-text[3,6] enter:data[3,6] exit:data[3,6] exit:chunk-text[3,6] exit:label-text[3,6] enter:label-marker[6,7] exit:label-marker[6,7] exit:label-link[2,7] enter:resource[7,21] enter:resource-destination[8,11] exit:resource-destination[8,11] enter:resource-title[13,19] exit:resource-title[13,19] exit:resource[7,21] exit:label-image[1,21] exit:chunk-text[1,21] exit:label-text[1,21] enter:label-marker[21,22] exit:label-marker[21,22] exit:label-link[0,22] enter:resource[22,30] enter:resource-destination[23,29] exit:resource-destination[23,29] exit:resource[22,30] exit:link[0,30] exit:chunk-text[0,30] exit:paragraph[0,31] end=31
```

## parses: tree

```
Root[0,31]
  children: Paragraph[0,31]
    children: Link[0,30] url[23,29]
      children: Image[1,21] url[8,11] title[13,19]
        children: Text[3,6] value="img"
```

## prints {"mode":"beautify"}: code

```
[![img](url "title[")](/outer)
```

## prints {"mode":"copy"}: code

```
[![img](url "title[")](/outer)

```
