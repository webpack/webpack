## tokenizes: tokens

```
enter:html-flow[0,91] exit:html-flow[0,91] enter:line-ending-blank[91,92] exit:line-ending-blank[91,92] enter:paragraph[92,118] enter:chunk-text[92,117] enter:data[92,105] exit:data[92,105] enter:data[105,117] exit:data[105,117] exit:chunk-text[92,117] exit:paragraph[92,118] enter:line-ending-blank[118,119] exit:line-ending-blank[118,119] enter:setext-heading[119,127] enter:chunk-text[119,122] enter:data[119,122] exit:data[119,122] exit:chunk-text[119,122] enter:setext-heading-line[123,127] exit:setext-heading-line[123,127] exit:setext-heading[119,127] end=127
```

## parses: tree

```
Root[0,127]
  children[0]: Html[0,91] value="<!-- https://spec.commonmark.org/0.31.2/#example-215 -->\n[foo]: /url1\n[foo]: /url2\nbar\n===\n"
  children[1]: Definition[92,105] name="foo" value="foo" url[99,104]
  children[2]: Definition[105,118] name="foo" value="foo" url[112,117]
  children[3]: Heading[119,127] value=1 setext
    children: Text[119,122] value="bar"
```

## prints {"mode":"beautify"}: code

```
<!-- https://spec.commonmark.org/0.31.2/#example-215 -->
[foo]: /url1
[foo]: /url2
bar
===

[foo]: /url1

[foo]: /url2

bar
===
```
