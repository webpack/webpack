## tokenizes: tokens

```
enter:paragraph[0,26] enter:chunk-text[0,25] enter:link[0,25] enter:label-link[0,3] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,2] enter:chunk-text[1,2] enter:data[1,2] exit:data[1,2] exit:chunk-text[1,2] exit:label-text[1,2] enter:label-marker[2,3] exit:label-marker[2,3] exit:label-link[0,3] enter:resource[3,25] enter:resource-destination[4,8] exit:resource-destination[4,8] enter:resource-title[10,23] exit:resource-title[10,23] exit:resource[3,25] exit:link[0,25] exit:chunk-text[0,25] exit:paragraph[0,26] end=26
```

## parses: tree

```
Root[0,26]
  children: Paragraph[0,26]
    children: Link[0,25] url[4,8] title[10,23]
      children: Text[1,2] value="x"
```

## prints {"mode":"beautify"}: code

```
[x](/url "first&#10;(second")
```

## prints {"mode":"copy"}: code

```
[x](/url (first
(second))

```
