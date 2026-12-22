## tokenizes: tokens

```
enter:paragraph[0,25] enter:chunk-text[0,24] enter:data[0,1] exit:data[0,1] enter:link[1,24] enter:label-link[1,16] enter:label-marker[1,2] exit:label-marker[1,2] enter:label-text[2,15] enter:chunk-text[2,15] enter:label-image[2,14] enter:label-marker[2,3] exit:label-marker[2,3] enter:label-link[3,8] enter:label-marker[3,4] exit:label-marker[3,4] enter:label-text[4,7] enter:chunk-text[4,7] enter:data[4,7] exit:data[4,7] exit:chunk-text[4,7] exit:label-text[4,7] enter:label-marker[7,8] exit:label-marker[7,8] exit:label-link[3,8] enter:resource[8,14] enter:resource-destination[9,13] exit:resource-destination[9,13] exit:resource[8,14] exit:label-image[2,14] enter:data[14,15] exit:data[14,15] exit:chunk-text[2,15] exit:label-text[2,15] enter:label-marker[15,16] exit:label-marker[15,16] exit:label-link[1,16] enter:resource[16,24] enter:resource-destination[17,23] exit:resource-destination[17,23] exit:resource[16,24] exit:link[1,24] exit:chunk-text[0,24] exit:paragraph[0,25] end=25
```

## parses: tree

```
Root[0,25]
  children: Paragraph[0,25]
    children[0]: Text[0,1] value="["
    children[1]: Link[1,24] url[17,23]
      children[0]: Image[2,14] url[9,13]
        children: Text[4,7] value="img"
      children[1]: Text[14,15] value="]"
```

## prints {"mode":"beautify"}: code

```
[[![img](url[)]](/outer)
```

## prints {"mode":"copy"}: code

```
[[![img](url[)]](/outer)

```
