## tokenizes: tokens

```
enter:paragraph[0,53] enter:chunk-text[0,52] enter:label-image[0,52] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-link[1,23] enter:label-marker[1,2] exit:label-marker[1,2] enter:label-text[2,22] enter:chunk-text[2,22] enter:autolink[2,22] enter:autolink-protocol[3,21] exit:autolink-protocol[3,21] exit:autolink[2,22] exit:chunk-text[2,22] exit:label-text[2,22] enter:label-marker[22,23] exit:label-marker[22,23] exit:label-link[1,23] enter:resource[23,52] enter:resource-destination[24,51] exit:resource-destination[24,51] exit:resource[23,52] exit:label-image[0,52] exit:chunk-text[0,52] exit:paragraph[0,53] end=53
```

## parses: tree

```
Root[0,53]
  children: Paragraph[0,53]
    children: Image[0,52] url[24,51]
      children: Link[2,22] autolink url[3,21]
        children: Text[3,21] value="http://example.com"
```

## prints {"mode":"beautify"}: code

```
![<http://example.com>](http://example.com/logo.png)
```

## prints {"mode":"copy"}: code

```
![<http://example.com>](http://example.com/logo.png)

```
