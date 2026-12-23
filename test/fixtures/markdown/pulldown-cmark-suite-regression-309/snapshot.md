## tokenizes: tokens

```
enter:paragraph[0,22] enter:chunk-text[0,21] enter:link[0,21] enter:label-link[0,16] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,15] enter:chunk-text[1,15] enter:html-text[1,6] exit:html-text[1,6] enter:data[6,9] exit:data[6,9] enter:html-text[9,15] exit:html-text[9,15] exit:chunk-text[1,15] exit:label-text[1,15] enter:label-marker[15,16] exit:label-marker[15,16] exit:label-link[0,16] enter:resource[16,21] enter:resource-destination[17,20] exit:resource-destination[17,20] exit:resource[16,21] exit:link[0,21] exit:chunk-text[0,21] exit:paragraph[0,22] end=22
```

## parses: tree

```
Root[0,22]
  children: Paragraph[0,22]
    children: Link[0,21] url[17,20]
      children[0]: Html[1,6] value="<foo>"
      children[1]: Text[6,9] value="bar"
      children[2]: Html[9,15] value="</foo>"
```

## prints {"mode":"beautify"}: code

```
[<foo>bar</foo>](url)

```
