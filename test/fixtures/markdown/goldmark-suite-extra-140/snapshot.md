## tokenizes: tokens

```
enter:paragraph[0,15] enter:chunk-text[0,14] enter:code-text[0,4] enter:code-text-sequence[0,1] exit:code-text-sequence[0,1] enter:code-text-data[1,3] exit:code-text-data[1,3] enter:code-text-sequence[3,4] exit:code-text-sequence[3,4] exit:code-text[0,4] enter:emphasis[4,10] enter:attention-sequence[4,5] exit:attention-sequence[4,5] enter:chunk-text[5,9] enter:data[5,9] exit:data[5,9] exit:chunk-text[5,9] enter:attention-sequence[9,10] exit:attention-sequence[9,10] exit:emphasis[4,10] enter:code-text[10,14] enter:code-text-sequence[10,11] exit:code-text-sequence[10,11] enter:code-text-data[11,13] exit:code-text-data[11,13] enter:code-text-sequence[13,14] exit:code-text-sequence[13,14] exit:code-text[10,14] exit:chunk-text[0,14] exit:paragraph[0,15] end=15
```

## parses: tree

```
Root[0,15]
  children: Paragraph[0,15]
    children[0]: InlineCode[0,4] value="{%"
    children[1]: Emphasis[4,10] underscore
      children: Text[5,9] value="name"
    children[2]: InlineCode[10,14] value="%}"
```

## prints {"mode":"beautify"}: code

```
`{%`_name_`%}`
```

## prints {"mode":"copy"}: code

```
`{%`_name_`%}`

```
