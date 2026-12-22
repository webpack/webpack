## tokenizes: tokens

```
enter:paragraph[0,24] enter:chunk-text[0,23] enter:label-image[0,23] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-link[1,15] enter:label-marker[1,2] exit:label-marker[1,2] enter:label-text[2,14] enter:chunk-text[2,14] enter:label-image[2,14] enter:label-marker[2,3] exit:label-marker[2,3] enter:label-link[3,8] enter:label-marker[3,4] exit:label-marker[3,4] enter:label-text[4,7] enter:chunk-text[4,7] enter:data[4,7] exit:data[4,7] exit:chunk-text[4,7] exit:label-text[4,7] enter:label-marker[7,8] exit:label-marker[7,8] exit:label-link[3,8] enter:resource[8,14] enter:resource-destination[9,13] exit:resource-destination[9,13] exit:resource[8,14] exit:label-image[2,14] exit:chunk-text[2,14] exit:label-text[2,14] enter:label-marker[14,15] exit:label-marker[14,15] exit:label-link[1,15] enter:resource[15,23] enter:resource-destination[16,22] exit:resource-destination[16,22] exit:resource[15,23] exit:label-image[0,23] exit:chunk-text[0,23] exit:paragraph[0,24] end=24
```

## parses: tree

```
Root[0,24]
  children: Paragraph[0,24]
    children: Image[0,23] url[16,22]
      children: Image[2,14] url[9,13]
        children: Text[4,7] value="img"
```

## prints {"mode":"beautify"}: code

```
![![img](url[)](/outer)
```

## prints {"mode":"copy"}: code

```
![![img](url[)](/outer)

```
