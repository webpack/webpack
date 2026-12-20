## tokenizes: tokens

```
enter:paragraph[0,10] enter:chunk-text[0,9] enter:data[0,9] exit:data[0,9] exit:chunk-text[0,9] exit:paragraph[0,10] enter:line-ending-blank[10,11] exit:line-ending-blank[10,11] enter:paragraph[11,83] enter:chunk-text[11,82] enter:data[11,82] exit:data[11,82] exit:chunk-text[11,82] exit:paragraph[11,83] end=83
```

## parses: tree

```
Root[0,83]
  children[0]: Paragraph[0,10]
    children: Text[0,9] value="$10 - $20"
  children[1]: Paragraph[11,83]
    children: Text[11,82] value="Paragraph with $14 million.    But if more $dollars on the same line..."
```

## prints {"mode":"beautify"}: code

```
$10 - $20

Paragraph with $14 million.    But if more $dollars on the same line...
```

## prints {"mode":"copy"}: code

```
$10 - $20

Paragraph with $14 million.    But if more $dollars on the same line...

```
