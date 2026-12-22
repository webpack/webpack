## tokenizes: tokens

```
enter:paragraph[0,11] enter:chunk-text[0,10] enter:data[0,2] exit:data[0,2] enter:code-text[2,10] enter:code-text-sequence[2,3] exit:code-text-sequence[2,3] enter:code-text-data[3,9] exit:code-text-data[3,9] enter:code-text-sequence[9,10] exit:code-text-sequence[9,10] exit:code-text[2,10] exit:chunk-text[0,10] exit:paragraph[0,11] enter:line-ending-blank[11,12] exit:line-ending-blank[11,12] enter:paragraph[12,23] enter:chunk-text[12,22] enter:code-text[12,20] enter:code-text-sequence[12,13] exit:code-text-sequence[12,13] enter:code-text-data[13,19] exit:code-text-data[13,19] enter:code-text-sequence[19,20] exit:code-text-sequence[19,20] exit:code-text[12,20] enter:data[20,22] exit:data[20,22] exit:chunk-text[12,22] exit:paragraph[12,23] end=23
```

## parses: tree

```
Root[0,23]
  children[0]: Paragraph[0,11]
    children[0]: Text[0,2] value="~~"
    children[1]: InlineCode[2,10] value="code~~"
  children[1]: Paragraph[12,23]
    children[0]: InlineCode[12,20] value="~~code"
    children[1]: Text[20,22] value="~~"
```

## prints {"mode":"beautify"}: code

```
~~`code~~`

`~~code`~~
```

## prints {"mode":"copy"}: code

```
~~`code~~`

`~~code`~~

```
