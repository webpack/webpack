## tokenizes: tokens

```
enter:paragraph[0,36] enter:chunk-text[0,35] enter:code-text[0,35] enter:code-text-sequence[0,1] exit:code-text-sequence[0,1] enter:code-text-data[1,34] exit:code-text-data[1,34] enter:code-text-sequence[34,35] exit:code-text-sequence[34,35] exit:code-text[0,35] exit:chunk-text[0,35] exit:paragraph[0,36] enter:line-ending-blank[36,37] exit:line-ending-blank[36,37] enter:paragraph[37,73] enter:chunk-text[37,72] enter:code-text[37,72] enter:code-text-sequence[37,38] exit:code-text-sequence[37,38] enter:code-text-data[38,71] exit:code-text-data[38,71] enter:code-text-sequence[71,72] exit:code-text-sequence[71,72] exit:code-text[37,72] exit:chunk-text[37,72] exit:paragraph[37,73] enter:line-ending-blank[73,74] exit:line-ending-blank[73,74] enter:paragraph[74,110] enter:chunk-text[74,109] enter:code-text[74,109] enter:code-text-sequence[74,75] exit:code-text-sequence[74,75] enter:code-text-data[75,108] exit:code-text-data[75,108] enter:code-text-sequence[108,109] exit:code-text-sequence[108,109] exit:code-text[74,109] exit:chunk-text[74,109] exit:paragraph[74,110] end=110
```

## parses: tree

```
Root[0,110]
  children[0]: Paragraph[0,36]
    children: InlineCode[0,35] value="  three   spaces   everywhere  "
  children[1]: Paragraph[37,73]
    children: InlineCode[37,72] value="  three   spaces   everywhere  "
  children[2]: Paragraph[74,110]
    children: InlineCode[74,109] value="  three   spaces   everywhere  "
```

## prints {"mode":"beautify"}: code

```
`   three   spaces   everywhere   `

`   three   spaces   everywhere   `

`   three   spaces   everywhere   `
```

## prints {"mode":"copy"}: code

```
`   three   spaces   everywhere   `

`   three   spaces
  everywhere   `

`   three   spaces 
 everywhere   `

```
