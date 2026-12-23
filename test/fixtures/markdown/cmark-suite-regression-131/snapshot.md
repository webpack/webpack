## tokenizes: tokens

```
enter:paragraph[0,9] enter:chunk-text[0,8] enter:data[0,8] exit:data[0,8] exit:chunk-text[0,8] exit:paragraph[0,9] enter:line-ending-blank[9,10] exit:line-ending-blank[9,10] enter:paragraph[10,19] enter:chunk-text[10,18] enter:data[10,18] exit:data[10,18] exit:chunk-text[10,18] exit:paragraph[10,19] enter:line-ending-blank[19,20] exit:line-ending-blank[19,20] enter:paragraph[20,29] enter:chunk-text[20,28] enter:data[20,28] exit:data[20,28] exit:chunk-text[20,28] exit:paragraph[20,29] end=29
```

## parses: tree

```
Root[0,29]
  children[0]: Paragraph[0,9]
    children: Text[0,8] value="[a](\\ b)"
  children[1]: Paragraph[10,19]
    children: Text[10,18] value="[a](<<b)"
  children[2]: Paragraph[20,29]
    children[0]: Text[20,26] value="[a](<b"
    children[1]: Text[26,27] value="\n"
    children[2]: Text[27,28] value=")"
```

## prints {"mode":"beautify"}: code

```
[a](\ b)

[a](<<b)

[a](<b
)
```

## prints {"mode":"copy"}: code

```
[a](\ b)

[a](<<b)

[a](<b
)

```
