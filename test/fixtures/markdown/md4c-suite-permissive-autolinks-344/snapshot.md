## tokenizes: tokens

```
enter:paragraph[0,319] enter:chunk-text[0,318] enter:data[0,318] exit:data[0,318] exit:chunk-text[0,318] exit:paragraph[0,319] end=319
```

## parses: tree

```
Root[0,319]
  children: Paragraph[0,319]
    children[0]: Text[0,28] value="https://example.org/a?x=%20?"
    children[1]: Text[28,29] value="\n"
    children[2]: Text[29,57] value="https://example.org/a?x=%20!"
    children[3]: Text[57,58] value="\n"
    children[4]: Text[58,86] value="https://example.org/a?x=%20."
    children[5]: Text[86,87] value="\n"
    children[6]: Text[87,115] value="https://example.org/a?x=%20,"
    children[7]: Text[115,116] value="\n"
    children[8]: Text[116,144] value="https://example.org/a?x=%20:"
    children[9]: Text[144,145] value="\n"
    children[10]: Text[145,173] value="https://example.org/a?x=%20;"
    children[11]: Text[173,174] value="\n"
    children[12]: Text[174,202] value="https://example.org/a?x=%20*"
    children[13]: Text[202,203] value="\n"
    children[14]: Text[203,231] value="https://example.org/a?x=%20_"
    children[15]: Text[231,232] value="\n"
    children[16]: Text[232,260] value="https://example.org/a?x=%20~"
    children[17]: Text[260,261] value="\n"
    children[18]: Text[261,289] value="https://example.org/a?x=%20'"
    children[19]: Text[289,290] value="\n"
    children[20]: Text[290,318] value="https://example.org/a?x=%20\""
```

## prints {"mode":"beautify"}: code

```
https://example.org/a?x=%20?
https://example.org/a?x=%20!
https://example.org/a?x=%20.
https://example.org/a?x=%20,
https://example.org/a?x=%20:
https://example.org/a?x=%20;
https://example.org/a?x=%20*
https://example.org/a?x=%20_
https://example.org/a?x=%20~
https://example.org/a?x=%20'
https://example.org/a?x=%20"
```

## prints {"mode":"copy"}: code

```
https://example.org/a?x=%20?
https://example.org/a?x=%20!
https://example.org/a?x=%20.
https://example.org/a?x=%20,
https://example.org/a?x=%20:
https://example.org/a?x=%20;
https://example.org/a?x=%20*
https://example.org/a?x=%20_
https://example.org/a?x=%20~
https://example.org/a?x=%20'
https://example.org/a?x=%20"

```
