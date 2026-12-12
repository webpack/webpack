## tokenizes: tokens

```
enter:paragraph[0,44] enter:chunk-text[0,43] enter:link[0,43] enter:label-link[0,2] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,1] exit:label-text[1,1] enter:label-marker[1,2] exit:label-marker[1,2] exit:label-link[0,2] enter:resource[2,43] enter:resource-destination[3,42] exit:resource-destination[3,42] exit:resource[2,43] exit:link[0,43] exit:chunk-text[0,43] exit:paragraph[0,44] end=44
```

## parses: tree

```
Root[0,44]
  children: Paragraph[0,44]
    children: Link[0,43] url[3,42]
```

## prints {"mode":"beautify"}: code

```
[](http://example.com/path?a=1&amp;b=2&amp;c=3)
```

## prints {"mode":"copy"}: code

```
[](http://example.com/path?a=1&amp;b=2&c=3)

```
