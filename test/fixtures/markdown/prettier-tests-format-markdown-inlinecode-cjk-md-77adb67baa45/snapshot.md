## tokenizes: tokens

```
enter:paragraph[0,20] enter:chunk-text[0,19] enter:code-text[0,19] enter:code-text-sequence[0,1] exit:code-text-sequence[0,1] enter:code-text-data[1,18] exit:code-text-data[1,18] enter:code-text-sequence[18,19] exit:code-text-sequence[18,19] exit:code-text[0,19] exit:chunk-text[0,19] exit:paragraph[0,20] end=20
```

## parses: tree

```
Root[0,20]
  children: Paragraph[0,20]
    children: InlineCode[0,19] value="const x = \"中文123\""
```

## prints {"mode":"beautify"}: code

```
`const x = "中文123"`
```

## prints {"mode":"copy"}: code

```
`const x = "中文123"`

```
