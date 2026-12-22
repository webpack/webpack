## tokenizes: tokens

```
enter:paragraph[0,23] enter:chunk-text[0,22] enter:link[0,22] enter:label-link[0,3] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,2] enter:chunk-text[1,2] enter:data[1,2] exit:data[1,2] exit:chunk-text[1,2] exit:label-text[1,2] enter:label-marker[2,3] exit:label-marker[2,3] exit:label-link[0,3] enter:resource[3,22] enter:resource-destination[4,11] exit:resource-destination[4,11] enter:resource-title[13,20] exit:resource-title[13,20] exit:resource[3,22] exit:link[0,22] exit:chunk-text[0,22] exit:paragraph[0,23] enter:line-ending-blank[23,24] exit:line-ending-blank[23,24] enter:paragraph[24,40] enter:chunk-text[24,39] enter:link[24,39] enter:label-link[24,27] enter:label-marker[24,25] exit:label-marker[24,25] enter:label-text[25,26] enter:chunk-text[25,26] enter:data[25,26] exit:data[25,26] exit:chunk-text[25,26] exit:label-text[25,26] enter:label-marker[26,27] exit:label-marker[26,27] exit:label-link[24,27] enter:resource[27,39] enter:resource-destination[28,38] exit:resource-destination[28,38] exit:resource[27,39] exit:link[24,39] exit:chunk-text[24,39] exit:paragraph[24,40] end=40
```

## parses: tree

```
Root[0,40]
  children[0]: Paragraph[0,23]
    children: Link[0,22] url[4,11] title[13,20]
      children: Text[1,2] value="a"
  children[1]: Paragraph[24,40]
    children: Link[24,39] url[28,38]
      children: Text[25,26] value="b"
```

## prints {"mode":"beautify"}: code

```
[a](&amp;copy; "&amp;copy;")

[b](\\*)
```

## prints {"mode":"copy"}: code

```
[a](\&copy; "\&copy;")

[b](&#92;&#42;)

```
