## tokenizes: tokens

```
enter:paragraph[0,78] enter:chunk-text[0,77] enter:data[0,68] exit:data[0,68] enter:character-escape[68,70] exit:character-escape[68,70] enter:character-escape[70,72] exit:character-escape[70,72] enter:data[72,73] exit:data[72,73] enter:character-escape[73,75] exit:character-escape[73,75] enter:character-escape[75,77] exit:character-escape[75,77] exit:chunk-text[0,77] exit:paragraph[0,78] end=78
```

## parses: tree

```
Root[0,78]
  children: Paragraph[0,78]
    children[0]: Text[0,23] value="| Heading 1 | Heading 2"
    children[1]: Text[23,24] value="\n"
    children[2]: Text[24,47] value="| --------- | ---------"
    children[3]: Text[47,48] value="\n"
    children[4]: Text[48,65] value="| Cell 1 | Cell 2"
    children[5]: Text[65,66] value="\n"
    children[6]: Text[66,68] value="| "
    children[7]: Text[68,70] value="\\"
    children[8]: Text[70,72] value="`"
    children[9]: Text[72,73] value="|"
    children[10]: Text[73,75] value="\\"
    children[11]: Text[75,77] value="`"
```

## prints {"mode":"beautify"}: code

```
| Heading 1 | Heading 2
| --------- | ---------
| Cell 1 | Cell 2
| \\\`|\\\`
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
| Heading 1 | Heading 2 |
| --- | --- |
| Cell 1 | Cell 2 |
| \\\` | \\\` |
```

## prints {"mode":"copy"}: code

```
| Heading 1 | Heading 2
| --------- | ---------
| Cell 1 | Cell 2
| \\\`|\\\`

```
