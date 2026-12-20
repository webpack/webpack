## tokenizes: tokens

```
enter:paragraph[0,37] enter:chunk-text[0,36] enter:data[0,25] exit:data[0,25] enter:character-escape[25,27] exit:character-escape[25,27] enter:data[27,33] exit:data[27,33] enter:character-escape[33,35] exit:character-escape[33,35] enter:data[35,36] exit:data[35,36] exit:chunk-text[0,36] exit:paragraph[0,37] enter:line-ending-blank[37,38] exit:line-ending-blank[37,38] enter:paragraph[38,42] enter:chunk-text[38,41] enter:data[38,41] exit:data[38,41] exit:chunk-text[38,41] exit:paragraph[38,42] enter:line-ending-blank[42,43] exit:line-ending-blank[42,43] enter:paragraph[43,69] enter:chunk-text[43,68] enter:data[43,68] exit:data[43,68] exit:chunk-text[43,68] exit:paragraph[43,69] enter:line-ending-blank[69,70] exit:line-ending-blank[69,70] enter:paragraph[70,74] enter:chunk-text[70,73] enter:data[70,73] exit:data[70,73] exit:chunk-text[70,73] exit:paragraph[70,74] end=74
```

## parses: tree

```
Root[0,74]
  children[0]: Definition[0,37] name="a" value="a" url[5,9] title[11,35]
  children[1]: Paragraph[38,42]
    children: LinkReference[38,41] name="a" value="a"
      children: Text[39,40] value="a"
  children[2]: Paragraph[43,69]
    children[0]: Text[43,59] value="[b]: /url (first"
    children[1]: Text[59,60] value="\n"
    children[2]: Text[60,68] value="(second)"
  children[3]: Paragraph[70,74]
    children: Text[70,73] value="[b]"
```

## prints {"mode":"beautify"}: code

```
[a]: /url "first&#10;escaped (second)"

[a]

[b]: /url (first
(second)

[b]
```

## prints {"mode":"copy"}: code

```
[a]: /url (first
escaped \(second\))

[a]

[b]: /url (first
(second)

[b]

```
