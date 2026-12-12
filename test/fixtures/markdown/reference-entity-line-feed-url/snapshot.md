## tokenizes: tokens

```
enter:paragraph[0,13] enter:chunk-text[0,12] enter:link[0,12] enter:label-link[0,3] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,2] enter:chunk-text[1,2] enter:data[1,2] exit:data[1,2] exit:chunk-text[1,2] exit:label-text[1,2] enter:label-marker[2,3] exit:label-marker[2,3] exit:label-link[0,3] enter:resource[3,12] enter:resource-destination[4,11] exit:resource-destination[4,11] exit:resource[3,12] exit:link[0,12] exit:chunk-text[0,12] exit:paragraph[0,13] end=13
```

## parses: tree

```
Root[0,13]
  children: Paragraph[0,13]
    children: Link[0,12] url[4,11]
      children: Text[1,2] value="x"
```

## prints {"mode":"beautify"}: code

```
[x](a&#10;b)
```

## prints {"mode":"copy"}: code

```
[x](a&#10;b)

```
