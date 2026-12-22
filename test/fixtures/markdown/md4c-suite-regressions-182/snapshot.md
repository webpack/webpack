## tokenizes: tokens

```
enter:paragraph[0,35] enter:chunk-text[0,34] enter:data[0,2] exit:data[0,2] enter:link[2,32] enter:label-link[2,8] enter:label-marker[2,3] exit:label-marker[2,3] enter:label-text[3,7] enter:chunk-text[3,7] enter:data[3,7] exit:data[3,7] exit:chunk-text[3,7] exit:label-text[3,7] enter:label-marker[7,8] exit:label-marker[7,8] exit:label-link[2,8] enter:resource[8,32] enter:resource-destination[9,13] exit:resource-destination[9,13] enter:resource-title[15,30] exit:resource-title[15,30] exit:resource[8,32] exit:link[2,32] enter:data[32,34] exit:data[32,34] exit:chunk-text[0,34] exit:paragraph[0,35] end=35
```

## parses: tree

```
Root[0,35]
  children: Paragraph[0,35]
    children[0]: Text[0,2] value="x "
    children[1]: Link[2,32] url[9,13] title[15,30]
      children: Text[3,7] value="link"
    children[2]: Text[32,34] value=" x"
```

## prints {"mode":"beautify"}: code

```
x [link](/url "foo – bar") x
```

## prints {"mode":"copy"}: code

```
x [link](/url "foo &ndash; bar") x

```
