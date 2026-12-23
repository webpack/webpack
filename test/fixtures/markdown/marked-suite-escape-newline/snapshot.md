## tokenizes: tokens

```
enter:paragraph[0,11] enter:chunk-text[0,10] enter:data[0,4] exit:data[0,4] enter:hard-break-escape[4,6] exit:hard-break-escape[4,6] enter:data[6,10] exit:data[6,10] exit:chunk-text[0,10] exit:paragraph[0,11] enter:line-ending-blank[11,12] exit:line-ending-blank[11,12] enter:paragraph[12,44] enter:chunk-text[12,43] enter:data[12,16] exit:data[12,16] enter:hard-break-escape[16,18] exit:hard-break-escape[16,18] enter:data[18,43] exit:data[18,43] exit:chunk-text[12,43] exit:paragraph[12,44] enter:line-ending-blank[44,45] exit:line-ending-blank[44,45] enter:paragraph[45,80] enter:chunk-text[45,79] enter:link[45,79] enter:label-link[45,57] enter:label-marker[45,46] exit:label-marker[45,46] enter:label-text[46,56] enter:chunk-text[46,56] enter:data[46,50] exit:data[46,50] enter:hard-break-escape[50,52] exit:hard-break-escape[50,52] enter:data[52,56] exit:data[52,56] exit:chunk-text[46,56] exit:label-text[46,56] enter:label-marker[56,57] exit:label-marker[56,57] exit:label-link[45,57] enter:resource[57,79] enter:resource-destination[58,78] exit:resource-destination[58,78] exit:resource[57,79] exit:link[45,79] exit:chunk-text[45,79] exit:paragraph[45,80] enter:line-ending-blank[80,81] exit:line-ending-blank[80,81] enter:paragraph[81,104] enter:chunk-text[81,103] enter:data[81,86] exit:data[81,86] enter:hard-break-escape[86,88] exit:hard-break-escape[86,88] enter:data[88,93] exit:data[88,93] enter:data[93,97] exit:data[93,97] enter:hard-break-escape[97,99] exit:hard-break-escape[97,99] enter:data[99,103] exit:data[99,103] exit:chunk-text[81,103] exit:paragraph[81,104] end=104
```

## parses: tree

```
Root[0,104]
  children[0]: Paragraph[0,11]
    children: LinkReference[0,10] name="foo\\ bar" value="foo\\\nbar"
      children[0]: Text[1,4] value="foo"
      children[1]: Break[4,6]
      children[2]: Text[6,9] value="bar"
  children[1]: Definition[12,44] name="foo\\ bar" value="foo\\\nbar" url[24,43]
  children[2]: Paragraph[45,80]
    children: Link[45,79] url[58,78]
      children[0]: Text[46,50] value="foo2"
      children[1]: Break[50,52]
      children[2]: Text[52,56] value="bar2"
  children[3]: Paragraph[81,104]
    children: LinkReference[81,103] name="foo\\ bar" value="foo\\\nbar"
      children[0]: Text[82,86] value="foo3"
      children[1]: Break[86,88]
      children[2]: Text[88,92] value="bar3"
```

## prints {"mode":"beautify"}: code

```
[foo\
bar]

[foo\
bar]: https://example.com

[foo2\
bar2](https://example2.com)

[foo3\
bar3][foo\
bar]
```

## prints {"mode":"copy"}: code

```
[foo\
bar]

[foo\
bar]: https://example.com

[foo2\
bar2](https://example2.com)

[foo3\
bar3][foo\
bar]

```
