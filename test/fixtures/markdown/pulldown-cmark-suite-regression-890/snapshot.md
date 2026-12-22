## tokenizes: tokens

```
enter:paragraph[0,9] enter:chunk-text[0,8] enter:data[0,1] exit:data[0,1] enter:data[1,2] exit:data[1,2] enter:data[2,8] exit:data[2,8] exit:chunk-text[0,8] exit:paragraph[0,9] enter:line-ending-blank[9,10] exit:line-ending-blank[9,10] enter:paragraph[10,16] enter:chunk-text[10,15] enter:data[10,11] exit:data[10,11] enter:code-text[11,14] enter:code-text-sequence[11,12] exit:code-text-sequence[11,12] enter:code-text-data[12,13] exit:code-text-data[12,13] enter:code-text-sequence[13,14] exit:code-text-sequence[13,14] exit:code-text[11,14] enter:data[14,15] exit:data[14,15] exit:chunk-text[10,15] exit:paragraph[10,16] end=16
```

## parses: tree

```
Root[0,16]
  children[0]: Definition[0,9] name="`" value="`" url[5,8]
  children[1]: Paragraph[10,16]
    children[0]: Text[10,11] value="["
    children[1]: InlineCode[11,14] value="]"
    children[2]: Text[14,15] value="]"
```

## prints {"mode":"beautify"}: code

```
[`]: xx:

[`]`]
```

## prints {"mode":"copy"}: code

```
[`]: xx:

[`]`]

```
