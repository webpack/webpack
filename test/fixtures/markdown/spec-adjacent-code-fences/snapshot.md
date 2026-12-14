## tokenizes: tokens

```
enter:paragraph[0,12] enter:chunk-text[0,11] enter:data[0,1] exit:data[0,1] enter:data[1,4] exit:data[1,4] enter:code-text[4,11] enter:code-text-sequence[4,6] exit:code-text-sequence[4,6] enter:code-text-data[6,9] exit:code-text-data[6,9] enter:code-text-sequence[9,11] exit:code-text-sequence[9,11] exit:code-text[4,11] exit:chunk-text[0,11] exit:paragraph[0,12] end=12
```

## parses: tree

```
Root[0,12]
  children: Paragraph[0,12]
    children[0]: Text[0,1] value="`"
    children[1]: Text[1,4] value="foo"
    children[2]: InlineCode[4,11] value="bar"
```

## prints {"mode":"beautify"}: code

```
`foo``bar``
```

## prints {"mode":"copy"}: code

```
`foo``bar``

```
