## tokenizes: tokens

```
enter:paragraph[0,9] enter:chunk-text[0,8] enter:data[0,6] exit:data[0,6] enter:data[6,8] exit:data[6,8] exit:chunk-text[0,8] exit:paragraph[0,9] enter:line-ending-blank[9,10] exit:line-ending-blank[9,10] enter:paragraph[10,22] enter:chunk-text[10,21] enter:data[10,16] exit:data[10,16] enter:data[16,21] exit:data[16,21] exit:chunk-text[10,21] exit:paragraph[10,22] enter:line-ending-blank[22,23] exit:line-ending-blank[22,23] enter:paragraph[23,35] enter:chunk-text[23,34] enter:data[23,28] exit:data[23,28] enter:data[28,34] exit:data[28,34] exit:chunk-text[23,34] exit:paragraph[23,35] enter:line-ending-blank[35,36] exit:line-ending-blank[35,36] enter:paragraph[36,48] enter:chunk-text[36,47] enter:data[36,47] exit:data[36,47] exit:chunk-text[36,47] exit:paragraph[36,48] enter:line-ending-blank[48,49] exit:line-ending-blank[48,49] enter:paragraph[49,78] enter:chunk-text[49,77] enter:data[49,77] exit:data[49,77] exit:chunk-text[49,77] exit:paragraph[49,78] end=78
```

## parses: tree

```
Root[0,78]
  children[0]: Paragraph[0,9]
    children: LinkReference[0,8] name="^foo" value="^foo"
      children: Text[1,5] value="^foo"
  children[1]: Paragraph[10,22]
    children: LinkReference[10,21] name="baz" value="baz"
      children: Text[11,15] value="^foo"
  children[2]: Paragraph[23,35]
    children: LinkReference[23,34] name="^foo" value="^foo"
      children: Text[24,27] value="baz"
  children[3]: Definition[36,48] name="^foo" value="^foo" url[44,47]
  children[4]: Definition[49,78] name="baz" value="baz" url[56,77]
```

## prints {"mode":"beautify"}: code

```
[^foo][]

[^foo][baz]

[baz][^foo]

[^foo]: bar

[baz]: https://rust-lang.org
```

## prints {"mode":"copy"}: code

```
[^foo][]

[^foo][baz]

[baz][^foo]

[^foo]: bar

[baz]: https://rust-lang.org

```
