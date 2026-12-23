## tokenizes: tokens

```
enter:paragraph[0,13] enter:chunk-text[0,12] enter:character-escape[0,2] exit:character-escape[0,2] enter:code-text[2,12] enter:code-text-sequence[2,3] exit:code-text-sequence[2,3] enter:code-text-data[3,11] exit:code-text-data[3,11] enter:code-text-sequence[11,12] exit:code-text-sequence[11,12] exit:code-text[2,12] exit:chunk-text[0,12] exit:paragraph[0,13] end=13
```

## parses: tree

```
Root[0,13]
  children: Paragraph[0,13]
    children[0]: Text[0,2] value="`"
    children[1]: InlineCode[2,12] value="foo``bar"
```

## prints {"mode":"beautify"}: code

`````
\````foo``bar```
`````

## prints {"mode":"copy"}: code

```
\``foo``bar`

```
