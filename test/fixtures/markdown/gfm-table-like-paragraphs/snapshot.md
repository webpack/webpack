## tokenizes: tokens

```
enter:paragraph[0,7] enter:chunk-text[0,6] enter:data[0,2] exit:data[0,2] enter:character-escape[2,4] exit:character-escape[2,4] enter:data[4,6] exit:data[4,6] exit:chunk-text[0,6] exit:paragraph[0,7] enter:line-ending-blank[7,8] exit:line-ending-blank[7,8] enter:setext-heading[8,18] enter:chunk-text[8,13] enter:data[8,13] exit:data[8,13] exit:chunk-text[8,13] enter:setext-heading-line[14,18] exit:setext-heading-line[14,18] exit:setext-heading[8,18] enter:line-ending-blank[18,19] exit:line-ending-blank[18,19] enter:paragraph[19,26] enter:chunk-text[19,25] enter:data[19,25] exit:data[19,25] exit:chunk-text[19,25] exit:paragraph[19,26] end=26
```

## parses: tree

```
Root[0,26]
  children[0]: Paragraph[0,7]
    children[0]: Text[0,1] value="a"
    children[1]: Text[1,2] value="\n"
    children[2]: Text[2,4] value="|"
    children[3]: Text[4,6] value="-|"
  children[1]: Heading[8,18] value=2 setext
    children: Text[8,13] value="b | c"
  children[2]: Paragraph[19,26]
    children[0]: Text[19,20] value="a"
    children[1]: Text[20,21] value="\n"
    children[2]: Text[21,23] value=":-"
    children[3]: Text[23,24] value="\n"
    children[4]: Text[24,25] value="b"
```

## prints {"mode":"beautify"}: code

```
a
\|-|

b | c
---

a
:-
b
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
a
\|-|

b | c
---

| a |
| :--- |
| b |
```

## prints {"mode":"copy"}: code

```
a
\|-|

b | c
---

a
:-
b

```
