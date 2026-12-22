## tokenizes: tokens

```
enter:paragraph[0,6] enter:chunk-text[0,5] enter:data[0,5] exit:data[0,5] exit:chunk-text[0,5] exit:paragraph[0,6] enter:line-ending-blank[6,7] exit:line-ending-blank[6,7] enter:paragraph[7,14] enter:chunk-text[7,13] enter:character-escape[7,9] exit:character-escape[7,9] enter:data[9,13] exit:data[9,13] exit:chunk-text[7,13] exit:paragraph[7,14] enter:line-ending-blank[14,15] exit:line-ending-blank[14,15] enter:paragraph[15,22] enter:chunk-text[15,21] enter:data[15,19] exit:data[15,19] enter:character-escape[19,21] exit:character-escape[19,21] exit:chunk-text[15,21] exit:paragraph[15,22] end=22
```

## parses: tree

```
Root[0,22]
  children[0]: Paragraph[0,6]
    children: Text[0,5] value="\"foo\""
  children[1]: Paragraph[7,14]
    children[0]: Text[7,9] value="\""
    children[1]: Text[9,13] value="foo\""
  children[2]: Paragraph[15,22]
    children[0]: Text[15,19] value="\"foo"
    children[1]: Text[19,21] value="\""
```

## prints {"mode":"beautify"}: code

```
"foo"

\"foo"

"foo\"
```

## prints {"mode":"copy"}: code

```
"foo"

\"foo"

"foo\"

```
