## tokenizes: tokens

```
enter:paragraph[0,17] enter:chunk-text[0,16] enter:link[0,16] enter:label-link[0,14] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,13] enter:chunk-text[1,13] enter:label-image[1,13] enter:label-marker[1,2] exit:label-marker[1,2] enter:label-link[2,7] enter:label-marker[2,3] exit:label-marker[2,3] enter:label-text[3,6] enter:chunk-text[3,6] enter:data[3,6] exit:data[3,6] exit:chunk-text[3,6] exit:label-text[3,6] enter:label-marker[6,7] exit:label-marker[6,7] exit:label-link[2,7] enter:resource[7,13] enter:resource-destination[8,12] exit:resource-destination[8,12] exit:resource[7,13] exit:label-image[1,13] exit:chunk-text[1,13] exit:label-text[1,13] enter:label-marker[13,14] exit:label-marker[13,14] exit:label-link[0,14] enter:resource[14,16] enter:resource-destination[15,15] exit:resource-destination[15,15] exit:resource[14,16] exit:link[0,16] exit:chunk-text[0,16] exit:paragraph[0,17] end=17
```

## parses: tree

```
Root[0,17]
  children: Paragraph[0,17]
    children: Link[0,16] url[15,15]
      children: Image[1,13] url[8,12]
        children: Text[3,6] value="img"
```

## prints {"mode":"beautify"}: code

```
[![img](url[)](<>)
```

## prints {"mode":"copy"}: code

```
[![img](url[)]()

```
