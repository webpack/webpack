## tokenizes: tokens

```
enter:paragraph[0,13] enter:chunk-text[0,12] enter:data[0,12] exit:data[0,12] exit:chunk-text[0,12] exit:paragraph[0,13] enter:line-ending-blank[13,14] exit:line-ending-blank[13,14] enter:paragraph[14,21] enter:chunk-text[14,21] enter:link[14,21] enter:label-link[14,19] enter:label-marker[14,15] exit:label-marker[14,15] enter:label-text[15,18] enter:chunk-text[15,18] enter:data[15,18] exit:data[15,18] exit:chunk-text[15,18] exit:label-text[15,18] enter:label-marker[18,19] exit:label-marker[18,19] exit:label-link[14,19] enter:resource[19,21] enter:resource-destination[20,20] exit:resource-destination[20,20] exit:resource[19,21] exit:link[14,21] exit:chunk-text[14,21] exit:paragraph[14,21] end=21
```

## parses: tree

```
Root[0,21]
  children[0]: Definition[0,13] name="foo" value="foo" url[7,12]
  children[1]: Paragraph[14,21]
    children: Link[14,21] url[20,20]
      children: Text[15,18] value="foo"
```

## prints {"mode":"beautify"}: code

```
[foo]: /url1

[foo](<>)
```

## prints {"mode":"copy"}: code

```
[foo]: /url1

[foo]()
```
