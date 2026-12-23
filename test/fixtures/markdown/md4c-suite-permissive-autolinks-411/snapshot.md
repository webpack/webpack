## tokenizes: tokens

```
enter:paragraph[0,85] enter:chunk-text[0,84] enter:data[0,54] exit:data[0,54] enter:character-escape[54,56] exit:character-escape[54,56] enter:data[56,79] exit:data[56,79] enter:character-escape[79,81] exit:character-escape[79,81] enter:data[81,82] exit:data[81,82] enter:character-escape[82,84] exit:character-escape[82,84] exit:chunk-text[0,84] exit:paragraph[0,85] end=85
```

## parses: tree

```
Root[0,85]
  children: Paragraph[0,85]
    children[0]: Text[0,24] value="https://example.org/?a=b"
    children[1]: Text[24,29] value="&"
    children[2]: Text[29,32] value="c=d"
    children[3]: Text[32,33] value="\n"
    children[4]: Text[33,54] value="https://example.org/a"
    children[5]: Text[54,56] value="_"
    children[6]: Text[56,57] value="b"
    children[7]: Text[57,58] value="\n"
    children[8]: Text[58,79] value="https://example.org/a"
    children[9]: Text[79,81] value="("
    children[10]: Text[81,82] value="b"
    children[11]: Text[82,84] value=")"
```

## prints {"mode":"beautify"}: code

```
https://example.org/?a=b&amp;c=d
https://example.org/a\_b
https://example.org/a\(b\)
```

## prints {"mode":"copy"}: code

```
https://example.org/?a=b&amp;c=d
https://example.org/a\_b
https://example.org/a\(b\)

```
