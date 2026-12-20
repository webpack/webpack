## tokenizes: tokens

```
enter:paragraph[0,9] enter:chunk-text[0,8] enter:code-text[0,3] enter:code-text-sequence[0,1] exit:code-text-sequence[0,1] enter:code-text-data[1,2] exit:code-text-data[1,2] enter:code-text-sequence[2,3] exit:code-text-sequence[2,3] exit:code-text[0,3] enter:data[3,4] exit:data[3,4] enter:code-text[4,8] enter:code-text-sequence[4,5] exit:code-text-sequence[4,5] enter:code-text-data[5,7] exit:code-text-data[5,7] enter:code-text-sequence[7,8] exit:code-text-sequence[7,8] exit:code-text[4,8] exit:chunk-text[0,8] exit:paragraph[0,9] end=9
```

## parses: tree

```
Root[0,9]
  children: Paragraph[0,9]
    children[0]: InlineCode[0,3] value=" "
    children[1]: Text[3,4] value="\n"
    children[2]: InlineCode[4,8] value="  "
```

## prints {"mode":"beautify"}: code

```
` `
`  `
```

## prints {"mode":"copy"}: code

```
` `
`  `

```
