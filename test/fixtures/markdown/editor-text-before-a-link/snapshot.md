## tokenizes: tokens

```
enter:paragraph[0,24] enter:chunk-text[0,23] enter:data[0,2] exit:data[0,2] enter:autolink[2,23] enter:autolink-protocol[3,22] exit:autolink-protocol[3,22] exit:autolink[2,23] exit:chunk-text[0,23] exit:paragraph[0,24] end=24
```

## parses: tree

```
Root[0,24]
  children: Paragraph[0,24]
    children[0]: Text[0,2] value="x "
    children[1]: Link[2,23] autolink url[3,22]
      children: Text[3,22] value="https://example.com"
```

## prints {"mode":"beautify"}: code

```
x <https://example.com>
```

## prints {"mode":"copy"}: code

```
x <https://example.com>

```
