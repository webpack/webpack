## tokenizes: tokens

```
enter:paragraph[0,62] enter:chunk-text[0,61] enter:data[0,1] exit:data[0,1] enter:data[1,61] exit:data[1,61] exit:chunk-text[0,61] exit:paragraph[0,62] end=62
```

## parses: tree

```
Root[0,62]
  children: Paragraph[0,62]
    children: Text[0,61] value="[[Additional spacing    within the link should be preserved]]"
```

## prints {"mode":"beautify"}: code

```
[[Additional spacing    within the link should be preserved]]
```

## prints {"mode":"copy"}: code

```
[[Additional spacing    within the link should be preserved]]

```
