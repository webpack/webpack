## tokenizes: tokens

```
enter:paragraph[0,16] enter:chunk-text[0,15] enter:data[0,15] exit:data[0,15] exit:chunk-text[0,15] exit:paragraph[0,16] enter:line-ending-blank[16,17] exit:line-ending-blank[16,17] enter:paragraph[17,26] enter:chunk-text[17,25] enter:data[17,25] exit:data[17,25] exit:chunk-text[17,25] exit:paragraph[17,26] end=26
```

## parses: tree

```
Root[0,26]
  children[0]: Paragraph[0,16]
    children: Text[0,15] value="[x](/url \"first"
  children[1]: Paragraph[17,26]
    children: Text[17,25] value="second\")"
```

## prints {"mode":"beautify"}: code

```
[x](/url "first

second")
```

## prints {"mode":"copy"}: code

```
[x](/url "first

second")

```
