## tokenizes: tokens

```
enter:setext-heading[0,22] enter:chunk-text[0,10] enter:data[0,10] exit:data[0,10] exit:chunk-text[0,10] enter:setext-heading-line[11,22] exit:setext-heading-line[11,22] exit:setext-heading[0,22] enter:paragraph[22,57] enter:chunk-text[22,56] enter:data[22,56] exit:data[22,56] exit:chunk-text[22,56] exit:paragraph[22,57] end=57
```

## parses: tree

```
Root[0,57]
  children[0]: Heading[0,22] value=2 setext
    children: Text[0,10] value="[First try"
  children[1]: Paragraph[22,57]
    children: Text[22,56] value="Second try]: https://rust-lang.org"
```

## prints {"mode":"beautify"}: code

```
[First try
---

Second try]: https://rust-lang.org
```

## prints {"mode":"copy"}: code

```
[First try
----------
Second try]: https://rust-lang.org

```
