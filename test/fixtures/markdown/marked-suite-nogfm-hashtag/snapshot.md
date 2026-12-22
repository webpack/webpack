## tokenizes: tokens

```
enter:paragraph[0,8] enter:chunk-text[0,7] enter:data[0,7] exit:data[0,7] exit:chunk-text[0,7] exit:paragraph[0,8] enter:line-ending-blank[8,9] exit:line-ending-blank[8,9] enter:atx-heading[9,19] enter:atx-heading-sequence[9,10] exit:atx-heading-sequence[9,10] enter:atx-heading-text[11,18] enter:chunk-text[11,18] enter:data[11,18] exit:data[11,18] exit:chunk-text[11,18] exit:atx-heading-text[11,18] exit:atx-heading[9,19] enter:line-ending-blank[19,20] exit:line-ending-blank[19,20] enter:atx-heading[20,31] enter:atx-heading-sequence[20,21] exit:atx-heading-sequence[20,21] enter:atx-heading-text[23,30] enter:chunk-text[23,30] enter:data[23,30] exit:data[23,30] exit:chunk-text[23,30] exit:atx-heading-text[23,30] exit:atx-heading[20,31] end=31
```

## parses: tree

```
Root[0,31]
  children[0]: Paragraph[0,8]
    children: Text[0,7] value="#header"
  children[1]: Heading[9,19] value=1
    children: Text[11,18] value="header1"
  children[2]: Heading[20,31] value=1
    children: Text[23,30] value="header2"
```

## prints {"mode":"beautify"}: code

```
#header

# header1

# header2
```

## prints {"mode":"copy"}: code

```
#header

# header1

#  header2

```
