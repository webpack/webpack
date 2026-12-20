## tokenizes: tokens

```
enter:paragraph[0,6] enter:chunk-text[0,5] enter:code-text[0,5] enter:code-text-sequence[0,1] exit:code-text-sequence[0,1] enter:code-text-data[1,4] exit:code-text-data[1,4] enter:code-text-sequence[4,5] exit:code-text-sequence[4,5] exit:code-text[0,5] exit:chunk-text[0,5] exit:paragraph[0,6] end=6
```

## parses: tree

```
Root[0,6]
  children: Paragraph[0,6]
    children: InlineCode[0,5] value="a b"
```

## prints {"mode":"beautify"}: code

```
`a b`
```

## prints {"mode":"copy"}: code

```
`a b`

```
