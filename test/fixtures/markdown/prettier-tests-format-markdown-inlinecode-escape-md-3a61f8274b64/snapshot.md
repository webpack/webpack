## tokenizes: tokens

```
enter:paragraph[0,8] enter:chunk-text[0,7] enter:code-text[0,7] enter:code-text-sequence[0,1] exit:code-text-sequence[0,1] enter:code-text-data[1,6] exit:code-text-data[1,6] enter:code-text-sequence[6,7] exit:code-text-sequence[6,7] exit:code-text[0,7] exit:chunk-text[0,7] exit:paragraph[0,8] end=8
```

## parses: tree

```
Root[0,8]
  children: Paragraph[0,8]
    children: InlineCode[0,7] value="1*2*3"
```

## prints {"mode":"beautify"}: code

```
`1*2*3`
```

## prints {"mode":"copy"}: code

```
`1*2*3`

```
