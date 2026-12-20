## tokenizes: tokens

```
enter:paragraph[0,36] enter:chunk-text[0,35] enter:emphasis[0,18] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,17] enter:data[1,8] exit:data[1,8] enter:data[8,9] exit:data[8,9] enter:data[9,17] exit:data[9,17] exit:chunk-text[1,17] enter:attention-sequence[17,18] exit:attention-sequence[17,18] exit:emphasis[0,18] enter:data[18,27] exit:data[18,27] enter:code-text[27,35] enter:code-text-sequence[27,29] exit:code-text-sequence[27,29] enter:code-text-data[29,33] exit:code-text-data[29,33] enter:code-text-sequence[33,35] exit:code-text-sequence[33,35] exit:code-text[27,35] exit:chunk-text[0,35] exit:paragraph[0,36] end=36
```

## parses: tree

```
Root[0,36]
  children: Paragraph[0,36]
    children[0]: Emphasis[0,18]
      children[0]: Text[1,8] value="inside "
      children[1]: Text[8,9] value="`"
      children[2]: Text[9,17] value="unclosed"
    children[1]: Text[18,27] value=" outside "
    children[2]: InlineCode[27,35] value="wide"
```

## prints {"mode":"beautify"}: code

```
*inside `unclosed* outside ``wide``
```

## prints {"mode":"copy"}: code

```
*inside `unclosed* outside ``wide``

```
