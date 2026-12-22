## tokenizes: tokens

```
enter:paragraph[0,38] enter:chunk-text[0,38] enter:emphasis[0,38] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,37] enter:link[1,37] enter:label-link[1,10] enter:label-marker[1,2] exit:label-marker[1,2] enter:label-text[2,9] enter:chunk-text[2,9] enter:code-text[2,9] enter:code-text-sequence[2,3] exit:code-text-sequence[2,3] enter:code-text-data[3,8] exit:code-text-data[3,8] enter:code-text-sequence[8,9] exit:code-text-sequence[8,9] exit:code-text[2,9] exit:chunk-text[2,9] exit:label-text[2,9] enter:label-marker[9,10] exit:label-marker[9,10] exit:label-link[1,10] enter:resource[10,37] enter:resource-destination[11,36] exit:resource-destination[11,36] exit:resource[10,37] exit:link[1,37] exit:chunk-text[1,37] enter:attention-sequence[37,38] exit:attention-sequence[37,38] exit:emphasis[0,38] exit:chunk-text[0,38] exit:paragraph[0,38] end=38
```

## parses: tree

```
Root[0,38]
  children: Paragraph[0,38]
    children: Emphasis[0,38] underscore
      children: Link[1,37] url[11,36]
        children: InlineCode[2,9] value="a[b]c"
```

## prints {"mode":"beautify"}: code

```
_[`a[b]c`](http://example.com/_/path)_
```
