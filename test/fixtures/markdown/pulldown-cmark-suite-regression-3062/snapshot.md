## tokenizes: tokens

```
enter:paragraph[0,31] enter:chunk-text[0,30] enter:data[0,30] exit:data[0,30] exit:chunk-text[0,30] exit:paragraph[0,31] enter:line-ending-blank[31,32] exit:line-ending-blank[31,32] enter:paragraph[32,38] enter:chunk-text[32,37] enter:data[32,35] exit:data[32,35] enter:data[35,37] exit:data[35,37] exit:chunk-text[32,37] exit:paragraph[32,38] enter:line-ending-blank[38,39] exit:line-ending-blank[38,39] enter:paragraph[39,70] enter:chunk-text[39,69] enter:link[39,69] enter:label-link[39,42] enter:label-marker[39,40] exit:label-marker[39,40] enter:label-text[40,41] enter:chunk-text[40,41] enter:data[40,41] exit:data[40,41] exit:chunk-text[40,41] exit:label-text[40,41] enter:label-marker[41,42] exit:label-marker[41,42] exit:label-link[39,42] enter:resource[42,69] enter:resource-destination[43,64] exit:resource-destination[43,64] enter:resource-title[66,67] exit:resource-title[66,67] exit:resource[42,69] exit:link[39,69] exit:chunk-text[39,69] exit:paragraph[39,70] end=70
```

## parses: tree

```
Root[0,70]
  children[0]: Definition[0,31] name="a" value="a" url[5,26] title[28,29]
  children[1]: Paragraph[32,38]
    children: LinkReference[32,37] name="a" value="a"
      children: Text[33,34] value="a"
  children[2]: Paragraph[39,70]
    children: Link[39,69] url[43,64] title[66,67]
      children: Text[40,41] value="b"
```

## prints {"mode":"beautify"}: code

```
[a]: https://example.com/a "\u0000"

[a][]

[b](https://example.com/b "\u0000")
```

## prints {"mode":"copy"}: code

```
[a]: https://example.com/a "\u0000"

[a][]

[b](https://example.com/b "\u0000")

```
