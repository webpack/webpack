## tokenizes: tokens

```
enter:paragraph[0,11] enter:chunk-text[0,10] enter:label-image[0,8] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-link[1,6] enter:label-marker[1,2] exit:label-marker[1,2] enter:label-text[2,5] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] exit:label-text[2,5] enter:label-marker[5,6] exit:label-marker[5,6] exit:label-link[1,6] enter:resource[6,8] enter:resource-destination[7,7] exit:resource-destination[7,7] exit:resource[6,8] exit:label-image[0,8] enter:data[8,10] exit:data[8,10] exit:chunk-text[0,10] exit:paragraph[0,11] end=11
```

## parses: tree

```
Root[0,11]
  children: Paragraph[0,11]
    children[0]: Image[0,8] url[7,7]
      children: Text[2,5] value="[] "
    children[1]: Text[8,10] value="]]"
```

## prints {"mode":"beautify"}: code

```
![[] ](<>)]]
```

## prints {"mode":"copy"}: code

```
![[] ]()]]

```
