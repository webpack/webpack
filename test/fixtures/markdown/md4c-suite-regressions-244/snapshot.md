## tokenizes: tokens

```
enter:paragraph[0,19] enter:chunk-text[0,18] enter:link[0,17] enter:label-link[0,3] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,2] enter:chunk-text[1,2] enter:data[1,2] exit:data[1,2] exit:chunk-text[1,2] exit:label-text[1,2] enter:label-marker[2,3] exit:label-marker[2,3] exit:label-link[0,3] enter:resource[3,17] enter:resource-destination[4,7] exit:resource-destination[4,7] enter:resource-title[9,14] exit:resource-title[9,14] exit:resource[3,17] exit:link[0,17] enter:data[17,18] exit:data[17,18] exit:chunk-text[0,18] exit:paragraph[0,19] end=19
```

## parses: tree

```
Root[0,19]
  children: Paragraph[0,19]
    children[0]: Link[0,17] url[4,7] title[9,14]
      children: Text[1,2] value="x"
    children[1]: Text[17,18] value="x"
```

## prints {"mode":"beautify"}: code

```
[x](url "title")x
```

## prints {"mode":"copy"}: code

```
[x](url
'title'
)x

```
