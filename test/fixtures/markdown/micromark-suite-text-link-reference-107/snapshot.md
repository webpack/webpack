## tokenizes: tokens

```
enter:paragraph[0,12] enter:chunk-text[0,11] enter:data[0,11] exit:data[0,11] exit:chunk-text[0,11] exit:paragraph[0,12] enter:line-ending-blank[12,13] exit:line-ending-blank[12,13] enter:paragraph[13,52] enter:chunk-text[13,52] enter:data[13,17] exit:data[13,17] enter:autolink[17,52] enter:autolink-protocol[18,51] exit:autolink-protocol[18,51] exit:autolink[17,52] exit:chunk-text[13,52] exit:paragraph[13,52] end=52
```

## parses: tree

```
Root[0,52]
  children[0]: Definition[0,12] name="ref" value="ref" url[7,11]
  children[1]: Paragraph[13,52]
    children[0]: Text[13,17] value="[foo"
    children[1]: Link[17,52] autolink url[18,51]
      children: Text[18,51] value="http://example.com/?search=][ref]"
```

## prints {"mode":"beautify"}: code

```
[ref]: /uri

[foo<http://example.com/?search=][ref]>
```
