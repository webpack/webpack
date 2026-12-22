## tokenizes: tokens

```
enter:paragraph[0,45] enter:chunk-text[0,44] enter:data[0,28] exit:data[0,28] enter:character-escape[28,30] exit:character-escape[28,30] enter:data[30,44] exit:data[30,44] exit:chunk-text[0,44] exit:paragraph[0,45] enter:line-ending-blank[45,46] exit:line-ending-blank[45,46] enter:paragraph[46,61] enter:chunk-text[46,60] enter:character-escape[46,48] exit:character-escape[46,48] enter:data[48,60] exit:data[48,60] exit:chunk-text[46,60] exit:paragraph[46,61] enter:line-ending-blank[61,62] exit:line-ending-blank[61,62] enter:paragraph[62,104] enter:chunk-text[62,103] enter:data[62,103] exit:data[62,103] exit:chunk-text[62,103] exit:paragraph[62,104] end=104
```

## parses: tree

```
Root[0,104]
  children[0]: Paragraph[0,45]
    children[0]: Text[0,28] value="Character escapes, such as: "
    children[1]: Text[28,30] value="*"
    children[2]: Text[30,44] value="not emphasis*."
  children[1]: Paragraph[46,61]
    children[0]: Text[46,48] value="-"
    children[1]: Text[48,60] value=" not a list."
  children[2]: Paragraph[62,104]
    children: Text[62,103] value="Escaping non-punctuation doesn’t work: \\1"
```

## prints {"mode":"beautify"}: code

```
Character escapes, such as: \*not emphasis*.

\- not a list.

Escaping non-punctuation doesn’t work: \1
```

## prints {"mode":"copy"}: code

```
Character escapes, such as: \*not emphasis*.

\- not a list.

Escaping non-punctuation doesn’t work: \1

```
