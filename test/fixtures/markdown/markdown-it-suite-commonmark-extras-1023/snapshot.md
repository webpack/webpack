## tokenizes: tokens

```
enter:paragraph[0,16] enter:chunk-text[0,15] enter:data[0,5] exit:data[0,5] enter:code-text[5,10] enter:code-text-sequence[5,6] exit:code-text-sequence[5,6] enter:code-text-data[6,9] exit:code-text-data[6,9] enter:code-text-sequence[9,10] exit:code-text-sequence[9,10] exit:code-text[5,10] enter:data[10,14] exit:data[10,14] enter:data[14,15] exit:data[14,15] exit:chunk-text[0,15] exit:paragraph[0,16] end=16
```

## parses: tree

```
Root[0,16]
  children: Paragraph[0,16]
    children[0]: Text[0,5] value="[foo "
    children[1]: InlineCode[5,10] value="bar"
    children[2]: Text[10,14] value=" baz"
    children[3]: Text[14,15] value="`"
```

## prints {"mode":"beautify"}: code

```
[foo `bar` baz`
```

## prints {"mode":"copy"}: code

```
[foo `bar` baz`

```
