## tokenizes: tokens

```
enter:paragraph[0,5] enter:chunk-text[0,5] enter:code-text[0,5] enter:code-text-sequence[0,1] exit:code-text-sequence[0,1] enter:code-text-data[1,4] exit:code-text-data[1,4] enter:code-text-sequence[4,5] exit:code-text-sequence[4,5] exit:code-text[0,5] exit:chunk-text[0,5] exit:paragraph[0,5] end=5
```

## parses: tree

```
Root[0,5]
  children: Paragraph[0,5]
    children: InlineCode[0,5] value="bar"
```

## prints {"mode":"beautify"}: code

```
`bar`
```
