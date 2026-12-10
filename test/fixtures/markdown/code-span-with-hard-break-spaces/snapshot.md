## tokenizes: tokens

```
enter:paragraph[0,12] enter:chunk-text[0,11] enter:code-text[0,11] enter:code-text-sequence[0,1] exit:code-text-sequence[0,1] enter:code-text-data[1,10] exit:code-text-data[1,10] enter:code-text-sequence[10,11] exit:code-text-sequence[10,11] exit:code-text[0,11] exit:chunk-text[0,11] exit:paragraph[0,12] end=12
```

## parses: tree

```
Root[0,12]
  children: Paragraph[0,12]
    children: InlineCode[0,11] value="one   two"
```

## prints {"mode":"minify"}: code

```
`one   two`
```

## prints {"mode":"beautify"}: code

```
`one   two`
```
