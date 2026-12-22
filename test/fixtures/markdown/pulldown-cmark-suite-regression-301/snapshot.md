## tokenizes: tokens

```
enter:paragraph[0,13] enter:chunk-text[0,12] enter:link[0,12] enter:label-link[0,7] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,6] enter:chunk-text[1,6] enter:html-text[1,6] exit:html-text[1,6] exit:chunk-text[1,6] exit:label-text[1,6] enter:label-marker[6,7] exit:label-marker[6,7] exit:label-link[0,7] enter:resource[7,12] enter:resource-destination[8,11] exit:resource-destination[8,11] exit:resource[7,12] exit:link[0,12] exit:chunk-text[0,12] exit:paragraph[0,13] end=13
```

## parses: tree

```
Root[0,13]
  children: Paragraph[0,13]
    children: Link[0,12] url[8,11]
      children: Html[1,6] value="<foo>"
```

## prints {"mode":"beautify"}: code

```
[<foo>](url)

```
