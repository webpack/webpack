## tokenizes: tokens

```
enter:paragraph[0,17] enter:chunk-text[0,16] enter:data[0,5] exit:data[0,5] enter:data[5,11] exit:data[5,11] enter:data[11,16] exit:data[11,16] exit:chunk-text[0,16] exit:paragraph[0,17] enter:line-ending-blank[17,18] exit:line-ending-blank[17,18] enter:paragraph[18,53] enter:chunk-text[18,52] enter:link[18,52] enter:label-link[18,46] enter:label-marker[18,19] exit:label-marker[18,19] enter:label-text[19,45] enter:chunk-text[19,45] enter:data[19,23] exit:data[19,23] enter:autolink[23,45] enter:autolink-protocol[24,44] exit:autolink-protocol[24,44] exit:autolink[23,45] exit:chunk-text[19,45] exit:label-text[19,45] enter:label-marker[45,46] exit:label-marker[45,46] exit:label-link[18,46] enter:resource[46,52] enter:resource-destination[47,51] exit:resource-destination[47,51] exit:resource[46,52] exit:link[18,52] exit:chunk-text[18,52] exit:paragraph[18,53] enter:line-ending-blank[53,54] exit:line-ending-blank[53,54] enter:paragraph[54,75] enter:chunk-text[54,74] enter:label-image[54,74] enter:label-marker[54,55] exit:label-marker[54,55] enter:label-link[55,68] enter:label-marker[55,56] exit:label-marker[55,56] enter:label-text[56,67] enter:chunk-text[56,67] enter:link[56,67] enter:label-link[56,61] enter:label-marker[56,57] exit:label-marker[56,57] enter:label-text[57,60] enter:chunk-text[57,60] enter:data[57,60] exit:data[57,60] exit:chunk-text[57,60] exit:label-text[57,60] enter:label-marker[60,61] exit:label-marker[60,61] exit:label-link[56,61] enter:resource[61,67] enter:resource-destination[62,66] exit:resource-destination[62,66] exit:resource[61,67] exit:link[56,67] exit:chunk-text[56,67] exit:label-text[56,67] enter:label-marker[67,68] exit:label-marker[67,68] exit:label-link[55,68] enter:resource[68,74] enter:resource-destination[69,73] exit:resource-destination[69,73] exit:resource[68,74] exit:label-image[54,74] exit:chunk-text[54,74] exit:paragraph[54,75] enter:line-ending-blank[75,76] exit:line-ending-blank[75,76] enter:paragraph[76,88] enter:chunk-text[76,87] enter:data[76,87] exit:data[76,87] exit:chunk-text[76,87] exit:paragraph[76,88] end=88
```

## parses: tree

```
Root[0,88]
  children[0]: Paragraph[0,17]
    children: LinkReference[0,16] name="ref" value="ref"
      children: Text[1,10] value="foo [bar]"
  children[1]: Paragraph[18,53]
    children: Link[18,52] url[47,51]
      children[0]: Text[19,23] value="foo "
      children[1]: Link[23,45] autolink url[24,44]
        children: Text[24,44] value="https://example.com/"
  children[2]: Paragraph[54,75]
    children: Image[54,74] url[69,73]
      children: Link[56,67] url[62,66]
        children: Text[57,60] value="foo"
  children[3]: Definition[76,88] name="ref" value="ref" url[83,87]
```

## prints {"mode":"beautify"}: code

```
[foo [bar]][ref]

[foo <https://example.com/>](/uri)

![[foo](uri1)](uri2)

[ref]: /uri
```

## prints {"mode":"copy"}: code

```
[foo [bar]][ref]

[foo <https://example.com/>](/uri)

![[foo](uri1)](uri2)

[ref]: /uri

```
