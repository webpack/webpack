## tokenizes: tokens

```
length 405, sha256 2f69a44aa7d2cc8f
enter:paragraph[0,195] enter:chunk-text[0,194] enter:data[0,189] exit:data[0,189] enter:emphasis[189,194] enter:attention-sequence[189,190] exit:attention-sequence[189,190] enter:chunk-text[190,193] e
…
data[190,193] exit:data[190,193] exit:chunk-text[190,193] enter:attention-sequence[193,194] exit:attention-sequence[193,194] exit:emphasis[189,194] exit:chunk-text[0,194] exit:paragraph[0,195] end=195
```

## parses: tree

```
Root[0,195]
  children: Paragraph[0,195]
    children[0]: Text[0,189] value="*a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a "
    children[1]: Emphasis[189,194]
      children: Text[190,193] value="a b"
```

## prints {"mode":"beautify"}: code

```
*a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a b*
```

## prints {"mode":"copy"}: code

```
*a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a *a b*

```
