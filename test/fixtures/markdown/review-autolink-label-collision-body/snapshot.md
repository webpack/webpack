## tokenizes: tokens

```
enter:paragraph[0,24] enter:chunk-text[0,23] enter:data[0,20] exit:data[0,20] enter:emphasis[20,23] enter:attention-sequence[20,21] exit:attention-sequence[20,21] enter:chunk-text[21,22] enter:data[21,22] exit:data[21,22] exit:chunk-text[21,22] enter:attention-sequence[22,23] exit:attention-sequence[22,23] exit:emphasis[20,23] exit:chunk-text[0,23] exit:paragraph[0,24] end=24
```

## parses: tree

```
Root[0,24]
  children: Paragraph[0,24]
    children[0]: Text[0,20] value="https://example.com/"
    children[1]: Emphasis[20,23]
      children: Text[21,22] value="a"
```

## prints {"mode":"beautify"}: code

```
https://example.com/*a*
```

## prints {"mode":"copy"}: code

```
https://example.com/*a*

```
