## tokenizes: tokens

```
enter:paragraph[0,26] enter:chunk-text[0,25] enter:data[0,25] exit:data[0,25] exit:chunk-text[0,25] exit:paragraph[0,26] enter:line-ending-blank[26,27] exit:line-ending-blank[26,27] enter:setext-heading[27,57] enter:chunk-text[27,52] enter:data[27,52] exit:data[27,52] exit:chunk-text[27,52] enter:setext-heading-line[53,57] exit:setext-heading-line[53,57] exit:setext-heading[27,57] end=57
```

## parses: tree

```
Root[0,57]
  children[0]: Paragraph[0,26]
    children[0]: Text[0,9] value="paragraph"
    children[1]: Text[9,10] value="\n"
    children[2]: Text[10,25] value="#  continuation"
  children[1]: Heading[27,57] value=1 setext
    children[0]: Text[27,37] value="first line"
    children[1]: Text[37,38] value="\n"
    children[2]: Text[38,52] value="#  second line"
```

## prints {"mode":"beautify"}: code

```
paragraph
#  continuation

first line
#  second line
===
```

## prints {"mode":"copy"}: code

```
paragraph
#  continuation

first line
#  second line
===

```
