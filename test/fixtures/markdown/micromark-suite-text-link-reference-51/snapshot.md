## tokenizes: tokens

```
enter:paragraph[0,12] enter:chunk-text[0,11] enter:data[0,11] exit:data[0,11] exit:chunk-text[0,11] exit:paragraph[0,12] enter:line-ending-blank[12,13] exit:line-ending-blank[12,13] enter:paragraph[13,35] enter:chunk-text[13,35] enter:data[13,18] exit:data[13,18] enter:link[18,29] enter:label-link[18,23] enter:label-marker[18,19] exit:label-marker[18,19] enter:label-text[19,22] enter:chunk-text[19,22] enter:data[19,22] exit:data[19,22] exit:chunk-text[19,22] exit:label-text[19,22] enter:label-marker[22,23] exit:label-marker[22,23] exit:label-link[18,23] enter:resource[23,29] enter:resource-destination[24,28] exit:resource-destination[24,28] exit:resource[23,29] exit:link[18,29] enter:data[29,30] exit:data[29,30] enter:data[30,35] exit:data[30,35] exit:chunk-text[13,35] exit:paragraph[13,35] end=35
```

## parses: tree

```
Root[0,35]
  children[0]: Definition[0,12] name="ref" value="ref" url[7,11]
  children[1]: Paragraph[13,35]
    children[0]: Text[13,18] value="[foo "
    children[1]: Link[18,29] url[24,28]
      children: Text[19,22] value="bar"
    children[2]: Text[29,30] value="]"
    children[3]: LinkReference[30,35] name="ref" value="ref"
      children: Text[31,34] value="ref"
```

## prints {"mode":"beautify"}: code

```
[ref]: /uri

[foo [bar](/uri)][ref]
```
