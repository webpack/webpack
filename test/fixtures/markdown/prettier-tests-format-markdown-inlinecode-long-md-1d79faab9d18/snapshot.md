## tokenizes: tokens

```
enter:paragraph[0,99] enter:chunk-text[0,98] enter:code-text[0,98] enter:code-text-sequence[0,1] exit:code-text-sequence[0,1] enter:code-text-data[1,97] exit:code-text-data[1,97] enter:code-text-sequence[97,98] exit:code-text-sequence[97,98] exit:code-text[0,98] exit:chunk-text[0,98] exit:paragraph[0,99] end=99
```

## parses: tree

```
Root[0,99]
  children: Paragraph[0,99]
    children: InlineCode[0,98] value="this is a long long long long long long long long long long long long long long long inline code"
```

## prints {"mode":"beautify"}: code

```
`this is a long long long long long long long long long long long long long long long inline code`
```

## prints {"mode":"copy"}: code

```
`this is a long long long long long long long long long long long long long long long inline code`

```
