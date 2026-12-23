## tokenizes: tokens

```
enter:paragraph[0,39] enter:chunk-text[0,38] enter:link[0,38] enter:label-link[0,5] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,4] enter:chunk-text[1,4] enter:data[1,4] exit:data[1,4] exit:chunk-text[1,4] exit:label-text[1,4] enter:label-marker[4,5] exit:label-marker[4,5] exit:label-link[0,5] enter:resource[5,38] enter:resource-destination[6,25] exit:resource-destination[6,25] enter:resource-title[27,36] exit:resource-title[27,36] exit:resource[5,38] exit:link[0,38] exit:chunk-text[0,38] exit:paragraph[0,39] enter:line-ending-blank[39,40] exit:line-ending-blank[39,40] enter:paragraph[40,46] enter:chunk-text[40,45] enter:data[40,45] exit:data[40,45] exit:chunk-text[40,45] exit:paragraph[40,46] enter:line-ending-blank[46,47] exit:line-ending-blank[46,47] enter:paragraph[47,64] enter:chunk-text[47,63] enter:data[47,63] exit:data[47,63] exit:chunk-text[47,63] exit:paragraph[47,64] end=64
```

## parses: tree

```
Root[0,64]
  children[0]: Paragraph[0,39]
    children: Link[0,38] url[6,25] title[27,36]
      children: Text[1,4] value="aaa"
  children[1]: Paragraph[40,46]
    children: LinkReference[40,45] name="foo" value="foo"
      children: Text[41,44] value="foo"
  children[2]: Definition[47,64] name="foo" value="foo" url[54,55] title[57,62]
```

## prints {"mode":"beautify"}: code

```
[aaa](https://example.com "1&#10;2")

[foo]

[foo]: / "a&#10;b"
```

## prints {"mode":"copy"}: code

```
[aaa](https://example.com "1
      2")

[foo]

[foo]: / "a
  b"

```
