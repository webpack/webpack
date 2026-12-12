## tokenizes: tokens

```
enter:paragraph[0,27] enter:chunk-text[0,26] enter:autolink[0,26] enter:autolink-protocol[1,25] exit:autolink-protocol[1,25] exit:autolink[0,26] exit:chunk-text[0,26] exit:paragraph[0,27] end=27
```

## parses: tree

```
Root[0,27]
  children: Paragraph[0,27]
    children: Link[0,26] autolink url[1,25]
      children: Text[1,25] value="https://example.com/a\\*b"
```

## prints {"mode":"beautify"}: code

```
[https\:\/\/example\.com\/a\\\*b](https://example.com/a\\*b)
```

## prints {"mode":"copy"}: code

```
<https://example.com/a\*b>

```
