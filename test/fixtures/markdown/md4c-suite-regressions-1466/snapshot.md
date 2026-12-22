## tokenizes: tokens

```
enter:paragraph[0,25] enter:chunk-text[0,24] enter:link[0,24] enter:label-link[0,16] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,15] enter:chunk-text[1,15] enter:data[1,2] exit:data[1,2] enter:label-image[2,14] enter:label-marker[2,3] exit:label-marker[2,3] enter:label-link[3,8] enter:label-marker[3,4] exit:label-marker[3,4] enter:label-text[4,7] enter:chunk-text[4,7] enter:data[4,7] exit:data[4,7] exit:chunk-text[4,7] exit:label-text[4,7] enter:label-marker[7,8] exit:label-marker[7,8] exit:label-link[3,8] enter:resource[8,14] enter:resource-destination[9,13] exit:resource-destination[9,13] exit:resource[8,14] exit:label-image[2,14] enter:data[14,15] exit:data[14,15] exit:chunk-text[1,15] exit:label-text[1,15] enter:label-marker[15,16] exit:label-marker[15,16] exit:label-link[0,16] enter:resource[16,24] enter:resource-destination[17,23] exit:resource-destination[17,23] exit:resource[16,24] exit:link[0,24] exit:chunk-text[0,24] exit:paragraph[0,25] end=25
```

## parses: tree

```
Root[0,25]
  children: Paragraph[0,25]
    children: Link[0,24] url[17,23]
      children[0]: Text[1,2] value="["
      children[1]: Image[2,14] url[9,13]
        children: Text[4,7] value="img"
      children[2]: Text[14,15] value="]"
```

## prints {"mode":"beautify"}: code

```
[[![img](url[)]](/outer)
```

## prints {"mode":"copy"}: code

```
[[![img](url[)]](/outer)

```
