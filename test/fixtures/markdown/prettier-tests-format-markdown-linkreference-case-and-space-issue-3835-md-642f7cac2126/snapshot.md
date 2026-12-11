## tokenizes: tokens

```
enter:paragraph[0,35] enter:chunk-text[0,34] enter:data[0,3] exit:data[0,3] enter:link[3,34] enter:label-link[3,14] enter:label-marker[3,4] exit:label-marker[3,4] enter:label-text[4,13] enter:chunk-text[4,13] enter:data[4,13] exit:data[4,13] exit:chunk-text[4,13] exit:label-text[4,13] enter:label-marker[13,14] exit:label-marker[13,14] exit:label-link[3,14] enter:resource[14,34] enter:resource-destination[15,33] exit:resource-destination[15,33] exit:resource[14,34] exit:link[3,34] exit:chunk-text[0,34] exit:paragraph[0,35] end=35
```

## parses: tree

```
Root[0,35]
  children: Paragraph[0,35]
    children[0]: Text[0,3] value="[1]"
    children[1]: Link[3,34] url[15,33]
      children: Text[4,13] value="Test Text"
```

## prints {"mode":"beautify"}: code

```
[1][Test Text](http://example.com)
```

## prints {"mode":"copy"}: code

```
[1][Test Text](http://example.com)

```
