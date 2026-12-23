## tokenizes: tokens

```
enter:setext-heading[0,8] enter:chunk-text[0,3] enter:data[0,3] exit:data[0,3] exit:chunk-text[0,3] enter:setext-heading-line[4,8] exit:setext-heading-line[4,8] exit:setext-heading[0,8] enter:line-ending-blank[8,9] exit:line-ending-blank[8,9] enter:atx-heading[9,16] enter:atx-heading-sequence[9,10] exit:atx-heading-sequence[9,10] enter:atx-heading-text[11,15] enter:chunk-text[11,15] enter:data[11,13] exit:data[11,13] enter:character-escape[13,15] exit:character-escape[13,15] exit:chunk-text[11,15] exit:atx-heading-text[11,15] exit:atx-heading[9,16] enter:line-ending-blank[16,17] exit:line-ending-blank[16,17] enter:paragraph[17,19] enter:chunk-text[17,18] enter:data[17,18] exit:data[17,18] exit:chunk-text[17,18] exit:paragraph[17,19] enter:atx-heading[19,21] enter:atx-heading-sequence[19,20] exit:atx-heading-sequence[19,20] exit:atx-heading[19,21] end=21
```

## parses: tree

```
Root[0,21]
  children[0]: Heading[0,8] value=1 setext
    children: Text[0,3] value="a #"
  children[1]: Heading[9,16] value=1
    children[0]: Text[11,13] value="b "
    children[1]: Text[13,15] value="#"
  children[2]: Paragraph[17,19]
    children: Text[17,18] value="c"
  children[3]: Heading[19,21] value=1
```

## prints {"mode":"beautify"}: code

```
a #
===

# b \#

c

# 
```

## prints {"mode":"copy"}: code

```
a #
===

# b \#

c
#

```
