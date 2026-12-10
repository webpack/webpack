## tokenizes: tokens

```
enter:paragraph[0,6] enter:chunk-text[0,5] enter:data[0,5] exit:data[0,5] exit:chunk-text[0,5] exit:paragraph[0,6] end=6
```

## parses: tree

```
Root[0,6]
  children: Paragraph[0,6]
    children: Text[0,5] value="[^1]:"
```

## prints {"mode":"minify"}: code

```
[^1]:
```

## parses {"entry":"parseMarkdown","options":{"dialect":"gfm"}}: tree

```
Root[0,6]
  children: FootnoteDefinition[0,6] name="1" value="1"
```

## prints {"mode":"beautify"}: code

```
[^1]:
```
