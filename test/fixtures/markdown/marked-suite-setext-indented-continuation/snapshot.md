## tokenizes: tokens

```
enter:setext-heading[0,16] enter:chunk-text[0,11] enter:data[0,11] exit:data[0,11] exit:chunk-text[0,11] enter:setext-heading-line[12,16] exit:setext-heading-line[12,16] exit:setext-heading[0,16] enter:line-ending-blank[16,17] exit:line-ending-blank[16,17] enter:setext-heading[17,30] enter:chunk-text[17,25] enter:data[17,25] exit:data[17,25] exit:chunk-text[17,25] enter:setext-heading-line[26,30] exit:setext-heading-line[26,30] exit:setext-heading[17,30] enter:line-ending-blank[30,31] exit:line-ending-blank[30,31] enter:setext-heading[31,67] enter:chunk-text[31,62] enter:data[31,62] exit:data[31,62] exit:chunk-text[31,62] enter:setext-heading-line[63,67] exit:setext-heading-line[63,67] exit:setext-heading[31,67] enter:line-ending-blank[67,68] exit:line-ending-blank[67,68] enter:code-indented[68,76] exit:code-indented[68,76] enter:paragraph[76,80] enter:chunk-text[76,79] enter:data[76,79] exit:data[76,79] exit:chunk-text[76,79] exit:paragraph[76,80] enter:line-ending-blank[80,81] exit:line-ending-blank[80,81] enter:paragraph[81,85] enter:chunk-text[81,84] enter:data[81,84] exit:data[81,84] exit:chunk-text[81,84] exit:paragraph[81,85] enter:thematic-break[85,89] exit:thematic-break[85,89] enter:paragraph[89,93] enter:chunk-text[89,92] enter:data[89,92] exit:data[89,92] exit:chunk-text[89,92] exit:paragraph[89,93] end=93
```

## parses: tree

```
Root[0,93]
  children[0]: Heading[0,16] value=1 setext
    children[0]: Text[0,3] value="Foo"
    children[1]: Text[3,4] value="\n"
    children[2]: Text[8,11] value="bar"
  children[1]: Heading[17,30] value=2 setext
    children[0]: Text[17,20] value="Foo"
    children[1]: Text[20,21] value="\n"
    children[2]: Text[22,25] value="bar"
  children[2]: Heading[31,67] value=1 setext
    children[0]: Text[31,34] value="aaa"
    children[1]: Text[34,35] value="\n"
    children[2]: Text[43,46] value="bbb"
    children[3]: Text[46,47] value="\n"
    children[4]: Text[59,62] value="ccc"
  children[3]: Code[68,76] value="Foo\n" indented
  children[4]: Paragraph[76,80]
    children: Text[76,79] value="==="
  children[5]: Paragraph[81,85]
    children: Text[81,84] value="Foo"
  children[6]: ThematicBreak[85,89]
  children[7]: Paragraph[89,93]
    children: Text[89,92] value="==="
```

## prints {"mode":"beautify"}: code

```
Foo
bar
===

Foo
bar
---

aaa
bbb
ccc
===

    Foo

\=\=\=

Foo

***

\=\=\=
```

## prints {"mode":"copy"}: code

```
Foo
    bar
===

Foo
	bar
---

aaa
        bbb
            ccc
===

    Foo
===

Foo
***
===

```
