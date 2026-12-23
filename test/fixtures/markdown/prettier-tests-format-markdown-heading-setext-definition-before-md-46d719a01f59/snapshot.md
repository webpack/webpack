## tokenizes: tokens

```
enter:html-flow[0,57] exit:html-flow[0,57] enter:setext-heading[57,91] enter:chunk-text[57,86] enter:data[57,70] exit:data[57,70] enter:data[70,86] exit:data[70,86] exit:chunk-text[57,86] enter:setext-heading-line[87,91] exit:setext-heading-line[87,91] exit:setext-heading[57,91] enter:line-ending-blank[91,92] exit:line-ending-blank[91,92] enter:paragraph[92,118] enter:chunk-text[92,117] enter:data[92,105] exit:data[92,105] enter:data[105,117] exit:data[105,117] exit:chunk-text[92,117] exit:paragraph[92,118] enter:line-ending-blank[118,119] exit:line-ending-blank[118,119] enter:setext-heading[119,127] enter:chunk-text[119,122] enter:data[119,122] exit:data[119,122] exit:chunk-text[119,122] enter:setext-heading-line[123,127] exit:setext-heading-line[123,127] exit:setext-heading[119,127] end=127
```

## parses: tree

```
Root[0,127]
  children[0]: Html[0,57] value="<!-- https://spec.commonmark.org/0.31.2/#example-215 -->\n"
  children[1]: Definition[57,70] name="foo" value="foo" url[64,69]
  children[2]: Definition[70,83] name="foo" value="foo" url[77,82]
  children[3]: Heading[83,91] value=1 setext
    children: Text[83,86] value="bar"
  children[4]: Definition[92,105] name="foo" value="foo" url[99,104]
  children[5]: Definition[105,118] name="foo" value="foo" url[112,117]
  children[6]: Heading[119,127] value=1 setext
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

## prints {"mode":"copy"}: code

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
