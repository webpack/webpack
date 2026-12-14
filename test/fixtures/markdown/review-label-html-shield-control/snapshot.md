## tokenizes: tokens

```
enter:paragraph[0,20] enter:chunk-text[0,19] enter:data[0,2] exit:data[0,2] enter:link[2,19] enter:label-link[2,13] enter:label-marker[2,3] exit:label-marker[2,3] enter:label-text[3,12] enter:chunk-text[3,12] enter:html-text[3,12] exit:html-text[3,12] exit:chunk-text[3,12] exit:label-text[3,12] enter:label-marker[12,13] exit:label-marker[12,13] exit:label-link[2,13] enter:resource[13,19] enter:resource-destination[14,18] exit:resource-destination[14,18] exit:resource[13,19] exit:link[2,19] exit:chunk-text[0,19] exit:paragraph[0,20] end=20
```

## parses: tree

```
Root[0,20]
  children: Paragraph[0,20]
    children[0]: Text[0,2] value="a "
    children[1]: Link[2,19] url[14,18]
      children: Html[3,12] value="<? x ] ?>"
```

## prints {"mode":"beautify"}: code

```
a [<? x ] ?>](/url)

```
