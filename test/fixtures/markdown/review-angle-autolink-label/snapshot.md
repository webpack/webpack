## tokenizes: tokens

```
enter:paragraph[0,37] enter:chunk-text[0,36] enter:link[0,36] enter:label-link[0,30] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,29] enter:chunk-text[1,29] enter:data[1,3] exit:data[1,3] enter:autolink[3,27] enter:autolink-protocol[4,26] exit:autolink-protocol[4,26] exit:autolink[3,27] enter:data[27,29] exit:data[27,29] exit:chunk-text[1,29] exit:label-text[1,29] enter:label-marker[29,30] exit:label-marker[29,30] exit:label-link[0,30] enter:resource[30,36] enter:resource-destination[31,35] exit:resource-destination[31,35] exit:resource[30,36] exit:link[0,36] exit:chunk-text[0,36] exit:paragraph[0,37] end=37
```

## parses: tree

```
Root[0,37]
  children: Paragraph[0,37]
    children: Link[0,36] url[31,35]
      children[0]: Text[1,3] value="a "
      children[1]: Link[3,27] autolink url[4,26]
        children: Text[4,26] value="https://example.com/q]"
      children[2]: Text[27,29] value=" b"
```

## prints {"mode":"beautify"}: code

```
[a <https://example.com/q]> b](dest)
```

## prints {"mode":"copy"}: code

```
[a <https://example.com/q]> b](dest)

```
