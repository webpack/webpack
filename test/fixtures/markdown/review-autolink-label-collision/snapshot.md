## tokenizes: tokens

```
enter:paragraph[0,26] enter:chunk-text[0,25] enter:autolink[0,25] enter:autolink-protocol[1,24] exit:autolink-protocol[1,24] exit:autolink[0,25] exit:chunk-text[0,25] exit:paragraph[0,26] end=26
```

## parses: tree

```
Root[0,26]
  children: Paragraph[0,26]
    children: Link[0,25] autolink url[1,24]
      children: Text[1,24] value="https://example.com/*a*"
```

## prints {"mode":"beautify"}: code

```
<https://example.com/*a*>
```

## prints {"mode":"copy"}: code

```
<https://example.com/*a*>

```
