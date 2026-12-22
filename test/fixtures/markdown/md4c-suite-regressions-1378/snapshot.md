## tokenizes: tokens

```
enter:paragraph[0,43] enter:chunk-text[0,42] enter:label-image[0,42] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-link[1,36] enter:label-marker[1,2] exit:label-marker[1,2] enter:label-text[2,35] enter:chunk-text[2,35] enter:html-text[2,35] exit:html-text[2,35] exit:chunk-text[2,35] exit:label-text[2,35] enter:label-marker[35,36] exit:label-marker[35,36] exit:label-link[1,36] enter:resource[36,42] enter:resource-destination[37,41] exit:resource-destination[37,41] exit:resource[36,42] exit:label-image[0,42] exit:chunk-text[0,42] exit:paragraph[0,43] end=43
```

## parses: tree

```
Root[0,43]
  children: Paragraph[0,43]
    children: Image[0,42] url[37,41]
      children: Html[2,35] value="<x title=\" y\" onerror=\"alert(1)\">"
```

## prints {"mode":"beautify"}: code

```
![<x title=" y" onerror="alert(1)">](/url)

```
