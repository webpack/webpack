## tokenizes: tokens

```
enter:paragraph[0,36] enter:chunk-text[0,35] enter:link[0,35] enter:label-link[0,10] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,9] enter:chunk-text[1,9] enter:emphasis[1,9] enter:attention-sequence[1,2] exit:attention-sequence[1,2] enter:chunk-text[2,8] enter:strong[2,7] enter:attention-sequence[2,4] exit:attention-sequence[2,4] enter:chunk-text[4,5] enter:data[4,5] exit:data[4,5] exit:chunk-text[4,5] enter:attention-sequence[5,7] exit:attention-sequence[5,7] exit:strong[2,7] enter:data[7,8] exit:data[7,8] exit:chunk-text[2,8] enter:attention-sequence[8,9] exit:attention-sequence[8,9] exit:emphasis[1,9] exit:chunk-text[1,9] exit:label-text[1,9] enter:label-marker[9,10] exit:label-marker[9,10] exit:label-link[0,10] enter:resource[10,35] enter:resource-destination[11,34] exit:resource-destination[11,34] exit:resource[10,35] exit:link[0,35] exit:chunk-text[0,35] exit:paragraph[0,36] end=36
```

## parses: tree

```
Root[0,36]
  children: Paragraph[0,36]
    children: Link[0,35] url[11,34]
      children: Emphasis[1,9]
        children[0]: Strong[2,7]
          children: Text[4,5] value="a"
        children[1]: Text[7,8] value="b"
```

## prints {"mode":"beautify"}: code

```
[***a**b*](https://example.com/a[b)
```

## prints {"mode":"copy"}: code

```
[***a**b*](https://example.com/a[b)

```
