## tokenizes: tokens

```
enter:paragraph[0,20] enter:chunk-text[0,19] enter:data[0,14] exit:data[0,14] enter:character-escape[14,16] exit:character-escape[14,16] enter:character-escape[16,18] exit:character-escape[16,18] enter:data[18,19] exit:data[18,19] exit:chunk-text[0,19] exit:paragraph[0,20] enter:line-ending-blank[20,21] exit:line-ending-blank[20,21] enter:paragraph[21,28] enter:chunk-text[21,27] enter:data[21,27] exit:data[21,27] exit:chunk-text[21,27] exit:paragraph[21,28] end=28
```

## parses: tree

```
Root[0,28]
  children[0]: Definition[0,20] name="link" value="link" url[8,12] title[14,18]
  children[1]: Paragraph[21,28]
    children: LinkReference[21,27] name="link" value="link"
      children: Text[22,26] value="link"
```

## prints {"mode":"beautify"}: code

```
[link]: test "()"

[link]
```

## prints {"mode":"copy"}: code

```
[link]: test (\(\))

[link]

```
