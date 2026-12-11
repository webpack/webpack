## tokenizes: tokens

```
enter:paragraph[0,24] enter:chunk-text[0,23] enter:link[0,23] enter:label-link[0,3] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,2] enter:chunk-text[1,2] enter:data[1,2] exit:data[1,2] exit:chunk-text[1,2] exit:label-text[1,2] enter:label-marker[2,3] exit:label-marker[2,3] exit:label-link[0,3] enter:resource[3,23] enter:resource-destination[4,7] exit:resource-destination[4,7] enter:resource-title[9,21] exit:resource-title[9,21] exit:resource[3,23] exit:link[0,23] exit:chunk-text[0,23] exit:paragraph[0,24] end=24
```

## parses: tree

```
Root[0,24]
  children: Paragraph[0,24]
    children: Link[0,23] url[4,7] title[9,21]
      children: Text[1,2] value="x"
```

## prints {"mode":"beautify"}: code

```
[x](url "a&#10;&#10;b")
```

## prints {"mode":"copy"}: code

```
[x](url "a&#10;&#10;b")

```
