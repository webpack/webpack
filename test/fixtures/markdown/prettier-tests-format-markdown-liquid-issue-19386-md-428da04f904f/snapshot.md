## tokenizes: tokens

```
enter:paragraph[0,40] enter:chunk-text[0,39] enter:data[0,39] exit:data[0,39] exit:chunk-text[0,39] exit:paragraph[0,40] end=40
```

## parses: tree

```
Root[0,40]
  children: Paragraph[0,40]
    children: Text[0,39] value="{{ rule({\n    categories: {\n    }\n}) }}"
```

## prints {"mode":"beautify"}: code

```
{{ rule({
    categories: {
    }
}) }}
```
