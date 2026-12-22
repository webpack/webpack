## tokenizes: tokens

```
enter:paragraph[0,10] enter:chunk-text[0,9] enter:code-text[0,9] enter:code-text-sequence[0,1] exit:code-text-sequence[0,1] enter:code-text-data[1,8] exit:code-text-data[1,8] enter:code-text-sequence[8,9] exit:code-text-sequence[8,9] exit:code-text[0,9] exit:chunk-text[0,9] exit:paragraph[0,10] end=10
```

## parses: tree

```
Root[0,10]
  children: Paragraph[0,10]
    children: InlineCode[0,9] value="one two"
```

## prints {"mode":"beautify"}: code

```
`one two`
```

## prints {"mode":"beautify","visit":{"types":["Root","InlineCode"],"exit":false,"at":[{"type":"Root","do":"setValue","args":["bad"]},{"type":"InlineCode","do":"setValue","args":[""]}]}}: visits

```
Root[0,10] !setValue: markdown syntax: this node has no editable value
InlineCode[0,9] !setValue: markdown syntax: inline code needs a nonempty single line value
```

## prints {"mode":"copy"}: code

```
`one
two`

```
