## tokenizes: tokens

```
enter:paragraph[0,12] enter:chunk-text[0,11] enter:link[0,8] enter:label-link[0,4] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,3] enter:chunk-text[1,3] enter:data[1,2] exit:data[1,2] enter:data[2,3] exit:data[2,3] exit:chunk-text[1,3] exit:label-text[1,3] enter:label-marker[3,4] exit:label-marker[3,4] exit:label-link[0,4] enter:resource[4,8] enter:resource-destination[5,7] exit:resource-destination[5,7] exit:resource[4,8] exit:link[0,8] enter:data[8,10] exit:data[8,10] enter:data[10,11] exit:data[10,11] exit:chunk-text[0,11] exit:paragraph[0,12] end=12
```

## parses: tree

```
Root[0,12]
  children: Paragraph[0,12]
    children[0]: Link[0,8] url[5,7]
      children[0]: Text[1,2] value="`"
      children[1]: Text[2,3] value="a"
    children[1]: Text[8,10] value="``"
    children[2]: Text[10,11] value="b"
```

## prints {"mode":"beautify"}: code

```
[`a](/x)``b
```

## prints {"mode":"copy"}: code

```
[`a](/x)``b

```
