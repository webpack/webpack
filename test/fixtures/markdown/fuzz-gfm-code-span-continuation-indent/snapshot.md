## tokenizes: tokens

```
enter:paragraph[0,61] enter:chunk-text[0,60] enter:code-text[0,16] enter:code-text-sequence[0,1] exit:code-text-sequence[0,1] enter:code-text-data[1,15] exit:code-text-data[1,15] enter:code-text-sequence[15,16] exit:code-text-sequence[15,16] exit:code-text[0,16] enter:data[16,21] exit:data[16,21] enter:code-text[21,40] enter:code-text-sequence[21,24] exit:code-text-sequence[21,24] enter:code-text-data[24,37] exit:code-text-data[24,37] enter:code-text-sequence[37,40] exit:code-text-sequence[37,40] exit:code-text[21,40] enter:data[40,60] exit:data[40,60] exit:chunk-text[0,60] exit:paragraph[0,61] end=61
```

## parses: tree

```
Root[0,61]
  children: Paragraph[0,61]
    children[0]: InlineCode[0,16] value="foo   bar  baz"
    children[1]: Text[16,17] value="\n"
    children[2]: InlineCode[21,40] value="aaa"
    children[3]: Text[40,41] value="\n"
    children[4]: Text[41,60] value="foo@bar.example.com"
```

## prints {"mode":"beautify"}: code

```
`foo   bar  baz`
`aaa`
foo@bar.example.com
```

## prints {"mode":"copy"}: code

````
`foo   bar 
baz`
    ```
    aaa
    ```
foo@bar.example.com

````
