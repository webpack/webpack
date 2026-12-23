## tokenizes: tokens

```
enter:paragraph[0,20] enter:chunk-text[0,19] enter:link[0,19] enter:label-link[0,3] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,2] enter:chunk-text[1,2] enter:data[1,2] exit:data[1,2] exit:chunk-text[1,2] exit:label-text[1,2] enter:label-marker[2,3] exit:label-marker[2,3] exit:label-link[0,3] enter:resource[3,19] enter:resource-destination[5,9] exit:resource-destination[5,9] enter:resource-title[11,16] exit:resource-title[11,16] exit:resource[3,19] exit:link[0,19] exit:chunk-text[0,19] exit:paragraph[0,20] enter:line-ending-blank[20,21] exit:line-ending-blank[20,21] enter:paragraph[21,39] enter:chunk-text[21,38] enter:data[21,38] exit:data[21,38] exit:chunk-text[21,38] exit:paragraph[21,39] enter:line-ending-blank[39,40] exit:line-ending-blank[39,40] enter:paragraph[40,44] enter:chunk-text[40,43] enter:data[40,43] exit:data[40,43] exit:chunk-text[40,43] exit:paragraph[40,44] end=44
```

## parses: tree

```
Root[0,44]
  children[0]: Paragraph[0,20]
    children: Link[0,19] url[5,9] title[11,16]
      children: Text[1,2] value="a"
  children[1]: Definition[21,39] name="b" value="b" url[26,30] title[32,37]
  children[2]: Paragraph[40,44]
    children: LinkReference[40,43] name="b" value="b"
      children: Text[41,42] value="b"
```

## prints {"mode":"beautify"}: code

```
[a](/url "title")

[b]: /url "title"

[b]
```

## prints {"mode":"copy"}: code

```
[a](	/url	"title"	)

[b]:	/url	"title"

[b]

```
