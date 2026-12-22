## tokenizes: tokens

```
enter:paragraph[0,22] enter:chunk-text[0,21] enter:link[0,21] enter:label-link[0,18] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,17] enter:chunk-text[1,17] enter:data[1,2] exit:data[1,2] enter:label-image[2,16] enter:label-marker[2,3] exit:label-marker[2,3] enter:label-link[3,13] enter:label-marker[3,4] exit:label-marker[3,4] enter:label-text[4,12] enter:chunk-text[4,12] enter:data[4,5] exit:data[4,5] enter:link[5,11] enter:label-link[5,8] enter:label-marker[5,6] exit:label-marker[5,6] enter:label-text[6,7] enter:chunk-text[6,7] enter:data[6,7] exit:data[6,7] exit:chunk-text[6,7] exit:label-text[6,7] enter:label-marker[7,8] exit:label-marker[7,8] exit:label-link[5,8] enter:resource[8,11] enter:resource-destination[9,10] exit:resource-destination[9,10] exit:resource[8,11] exit:link[5,11] enter:data[11,12] exit:data[11,12] exit:chunk-text[4,12] exit:label-text[4,12] enter:label-marker[12,13] exit:label-marker[12,13] exit:label-link[3,13] enter:resource[13,16] enter:resource-destination[14,15] exit:resource-destination[14,15] exit:resource[13,16] exit:label-image[2,16] enter:data[16,17] exit:data[16,17] exit:chunk-text[1,17] exit:label-text[1,17] enter:label-marker[17,18] exit:label-marker[17,18] exit:label-link[0,18] enter:resource[18,21] enter:resource-destination[19,20] exit:resource-destination[19,20] exit:resource[18,21] exit:link[0,21] exit:chunk-text[0,21] exit:paragraph[0,22] end=22
```

## parses: tree

```
Root[0,22]
  children: Paragraph[0,22]
    children[0]: Text[0,2] value="[ "
    children[1]: Image[2,16] url[14,15]
      children[0]: Text[4,5] value=" "
      children[1]: Link[5,11] url[9,10]
        children: Text[6,7] value="b"
      children[2]: Text[11,12] value=" "
    children[2]: Text[16,21] value=" ](y)"
```

## prints {"mode":"beautify"}: code

```
[ ![ [b](c) ](x) ](y)
```

## prints {"mode":"copy"}: code

```
[ ![ [b](c) ](x) ](y)

```
