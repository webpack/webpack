## tokenizes: tokens

```
enter:paragraph[0,17] enter:chunk-text[0,16] enter:data[0,1] exit:data[0,1] enter:label-image[1,13] enter:label-marker[1,2] exit:label-marker[1,2] enter:label-link[2,7] enter:label-marker[2,3] exit:label-marker[2,3] enter:label-text[3,6] enter:chunk-text[3,6] enter:data[3,6] exit:data[3,6] exit:chunk-text[3,6] exit:label-text[3,6] enter:label-marker[6,7] exit:label-marker[6,7] exit:label-link[2,7] enter:resource[7,13] enter:resource-destination[8,12] exit:resource-destination[8,12] exit:resource[7,13] exit:label-image[1,13] enter:data[13,16] exit:data[13,16] exit:chunk-text[0,16] exit:paragraph[0,17] end=17
```

## parses: tree

```
Root[0,17]
  children: Paragraph[0,17]
    children[0]: Text[0,1] value="["
    children[1]: Image[1,13] url[8,12]
      children: Text[3,6] value="img"
    children[2]: Text[13,16] value="]()"
```

## prints {"mode":"beautify"}: code

```
[![img](url[)]()
```

## prints {"mode":"copy"}: code

```
[![img](url[)]()

```
