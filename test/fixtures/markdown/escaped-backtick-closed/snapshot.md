## tokenizes: tokens

```
enter:paragraph[0,11] enter:chunk-text[0,10] enter:data[0,2] exit:data[0,2] enter:character-escape[2,4] exit:character-escape[2,4] enter:code-text[4,10] enter:code-text-sequence[4,5] exit:code-text-sequence[4,5] enter:code-text-data[5,9] exit:code-text-data[5,9] enter:code-text-sequence[9,10] exit:code-text-sequence[9,10] exit:code-text[4,10] exit:chunk-text[0,10] exit:paragraph[0,11] end=11
```

## parses: tree

```
Root[0,11]
  children: Paragraph[0,11]
    children[0]: Text[0,2] value="x "
    children[1]: Text[2,4] value="`"
    children[2]: InlineCode[4,10] value="code"
```

## prints {"mode":"minify"}: code

```
x \``code`
```

## prints {"mode":"beautify"}: code

```
x \``code`
```
