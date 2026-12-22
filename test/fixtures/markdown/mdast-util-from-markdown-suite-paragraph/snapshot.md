## tokenizes: tokens

```
enter:paragraph[0,19] enter:chunk-text[0,18] enter:data[0,18] exit:data[0,18] exit:chunk-text[0,18] exit:paragraph[0,19] enter:line-ending-blank[19,20] exit:line-ending-blank[19,20] enter:paragraph[20,40] enter:chunk-text[20,39] enter:data[20,39] exit:data[20,39] exit:chunk-text[20,39] exit:paragraph[20,40] enter:line-ending-blank[40,41] exit:line-ending-blank[40,41] enter:line-ending-blank[41,42] exit:line-ending-blank[41,42] enter:paragraph[42,64] enter:chunk-text[42,63] enter:data[42,63] exit:data[42,63] exit:chunk-text[42,63] exit:paragraph[42,64] enter:line-ending-blank[64,65] exit:line-ending-blank[64,65] enter:line-ending-blank[65,66] exit:line-ending-blank[65,66] enter:line-ending-blank[66,67] exit:line-ending-blank[66,67] enter:paragraph[67,88] enter:chunk-text[67,87] enter:data[67,87] exit:data[67,87] exit:chunk-text[67,87] exit:paragraph[67,88] end=88
```

## parses: tree

```
Root[0,88]
  children[0]: Paragraph[0,19]
    children: Text[0,18] value="A short paragraph."
  children[1]: Paragraph[20,40]
    children[0]: Text[20,21] value="A"
    children[1]: Text[21,22] value="\n"
    children[2]: Text[22,39] value="longer paragraph."
  children[2]: Paragraph[42,64]
    children: Text[42,63] value="A couple blank lines."
  children[3]: Paragraph[67,88]
    children: Text[67,87] value="Lots of blank lines."
```

## prints {"mode":"beautify"}: code

```
A short paragraph.

A
longer paragraph.

A couple blank lines.

Lots of blank lines.
```

## prints {"mode":"copy"}: code

```
A short paragraph.

A
longer paragraph.


A couple blank lines.



Lots of blank lines.

```
