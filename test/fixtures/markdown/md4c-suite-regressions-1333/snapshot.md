## tokenizes: tokens

```
enter:paragraph[0,12] enter:chunk-text[0,11] enter:label-image[0,7] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-link[1,3] enter:label-marker[1,2] exit:label-marker[1,2] enter:label-text[2,2] exit:label-text[2,2] enter:label-marker[2,3] exit:label-marker[2,3] exit:label-link[1,3] enter:resource[3,7] enter:resource-destination[4,6] exit:resource-destination[4,6] exit:resource[3,7] exit:label-image[0,7] enter:data[7,11] exit:data[7,11] exit:chunk-text[0,11] exit:paragraph[0,12] end=12
```

## parses: tree

```
Root[0,12]
  children: Paragraph[0,12]
    children[0]: Image[0,7] url[4,6]
    children[1]: Text[7,11] value="*]()"
```

## prints {"mode":"beautify"}: code

```
![]([^)*]()
```

## prints {"mode":"copy"}: code

```
![]([^)*]()

```
