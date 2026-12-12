## tokenizes: tokens

```
enter:paragraph[0,31] enter:chunk-text[0,30] enter:autolink[0,30] enter:autolink-protocol[1,29] exit:autolink-protocol[1,29] exit:autolink[0,30] exit:chunk-text[0,30] exit:paragraph[0,31] end=31
```

## parses: tree

```
Root[0,31]
  children: Paragraph[0,31]
    children: Link[0,30] autolink url[1,29]
      children: Text[1,29] value="https://example.com/a&copy;b"
```

## prints {"mode":"beautify"}: code

```
[https\:\/\/example\.com\/a&amp;copy;b](https://example.com/a&amp;copy;b)
```

## prints {"mode":"copy"}: code

```
<https://example.com/a&copy;b>

```
