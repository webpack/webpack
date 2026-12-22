## tokenizes: tokens

```
enter:paragraph[0,9] enter:chunk-text[0,9] enter:link[0,9] enter:label-link[0,2] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,1] exit:label-text[1,1] enter:label-marker[1,2] exit:label-marker[1,2] exit:label-link[0,2] enter:resource[2,9] enter:resource-destination[4,4] exit:resource-destination[4,4] enter:resource-title[7,7] exit:resource-title[7,7] exit:resource[2,9] exit:link[0,9] exit:chunk-text[0,9] exit:paragraph[0,9] end=9
```

## parses: tree

```
Root[0,9]
  children: Paragraph[0,9]
    children: Link[0,9] url[4,4] title[7,7]
```

## prints {"mode":"beautify"}: code

```
[](<> "")
```
