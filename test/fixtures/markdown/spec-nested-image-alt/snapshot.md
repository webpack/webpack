## tokenizes: tokens

```
enter:paragraph[0,27] enter:chunk-text[0,26] enter:label-image[0,26] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-link[1,19] enter:label-marker[1,2] exit:label-marker[1,2] enter:label-text[2,18] enter:chunk-text[2,18] enter:data[2,6] exit:data[2,6] enter:label-image[6,18] enter:label-marker[6,7] exit:label-marker[6,7] enter:label-link[7,12] enter:label-marker[7,8] exit:label-marker[7,8] enter:label-text[8,11] enter:chunk-text[8,11] enter:data[8,11] exit:data[8,11] exit:chunk-text[8,11] exit:label-text[8,11] enter:label-marker[11,12] exit:label-marker[11,12] exit:label-link[7,12] enter:resource[12,18] enter:resource-destination[13,17] exit:resource-destination[13,17] exit:resource[12,18] exit:label-image[6,18] exit:chunk-text[2,18] exit:label-text[2,18] enter:label-marker[18,19] exit:label-marker[18,19] exit:label-link[1,19] enter:resource[19,26] enter:resource-destination[20,25] exit:resource-destination[20,25] exit:resource[19,26] exit:label-image[0,26] exit:chunk-text[0,26] exit:paragraph[0,27] end=27
```

## parses: tree

```
Root[0,27]
  children: Paragraph[0,27]
    children: Image[0,26] url[20,25]
      children[0]: Text[2,6] value="foo "
      children[1]: Image[6,18] url[13,17]
        children: Text[8,11] value="bar"
```

## prints {"mode":"beautify"}: code

```
![foo ![bar](/url)](/url2)
```

## prints {"mode":"copy"}: code

```
![foo ![bar](/url)](/url2)

```
