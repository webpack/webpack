## tokenizes: tokens

```
enter:paragraph[0,10] enter:chunk-text[0,10] enter:label-image[0,10] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-link[1,3] enter:label-marker[1,2] exit:label-marker[1,2] enter:label-text[2,2] exit:label-text[2,2] enter:label-marker[2,3] exit:label-marker[2,3] exit:label-link[1,3] enter:resource[3,10] enter:resource-destination[5,5] exit:resource-destination[5,5] enter:resource-title[8,8] exit:resource-title[8,8] exit:resource[3,10] exit:label-image[0,10] exit:chunk-text[0,10] exit:paragraph[0,10] end=10
```

## parses: tree

```
Root[0,10]
  children: Paragraph[0,10]
    children: Image[0,10] url[5,5] title[8,8]
```

## prints {"mode":"beautify"}: code

```
![](<> "")
```
