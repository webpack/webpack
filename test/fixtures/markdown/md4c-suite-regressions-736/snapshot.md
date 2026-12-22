## tokenizes: tokens

```
enter:paragraph[0,68] enter:chunk-text[0,67] enter:label-image[0,67] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-link[1,42] enter:label-marker[1,2] exit:label-marker[1,2] enter:label-text[2,41] enter:chunk-text[2,41] enter:data[2,8] exit:data[2,8] enter:label-image[8,41] enter:label-marker[8,9] exit:label-marker[8,9] enter:label-link[9,16] enter:label-marker[9,10] exit:label-marker[9,10] enter:label-text[10,15] enter:chunk-text[10,15] enter:data[10,15] exit:data[10,15] exit:chunk-text[10,15] exit:label-text[10,15] enter:label-marker[15,16] exit:label-marker[15,16] exit:label-link[9,16] enter:resource[16,41] enter:resource-destination[17,26] exit:resource-destination[17,26] enter:resource-title[28,39] exit:resource-title[28,39] exit:resource[16,41] exit:label-image[8,41] exit:chunk-text[2,41] exit:label-text[2,41] enter:label-marker[41,42] exit:label-marker[41,42] exit:label-link[1,42] enter:resource[42,67] enter:resource-destination[43,52] exit:resource-destination[43,52] enter:resource-title[54,65] exit:resource-title[54,65] exit:resource[42,67] exit:label-image[0,67] exit:chunk-text[0,67] exit:paragraph[0,68] end=68
```

## parses: tree

```
Root[0,68]
  children: Paragraph[0,68]
    children: Image[0,67] url[43,52] title[54,65]
      children[0]: Text[2,8] value="outer "
      children[1]: Image[8,41] url[17,26] title[28,39]
        children: Text[10,15] value="inner"
```

## prints {"mode":"beautify"}: code

```
![outer ![inner](img_inner "inner title")](img_outer "outer title")
```

## prints {"mode":"copy"}: code

```
![outer ![inner](img_inner "inner title")](img_outer "outer title")

```
