## tokenizes: tokens

```
enter:paragraph[0,49] enter:chunk-text[0,48] enter:data[0,37] exit:data[0,37] enter:hard-break-escape[37,39] exit:hard-break-escape[37,39] enter:data[39,48] exit:data[39,48] exit:chunk-text[0,48] exit:paragraph[0,49] enter:line-ending-blank[49,50] exit:line-ending-blank[49,50] enter:paragraph[50,79] enter:chunk-text[50,78] enter:data[50,73] exit:data[50,73] enter:character-escape[73,75] exit:character-escape[73,75] enter:data[75,78] exit:data[75,78] exit:chunk-text[50,78] exit:paragraph[50,79] enter:line-ending-blank[79,80] exit:line-ending-blank[79,80] enter:paragraph[80,101] enter:chunk-text[80,100] enter:data[80,95] exit:data[80,95] enter:character-escape[95,97] exit:character-escape[95,97] enter:data[97,100] exit:data[97,100] exit:chunk-text[80,100] exit:paragraph[80,101] end=101
```

## parses: tree

```
Root[0,101]
  children[0]: Paragraph[0,49]
    children[0]: Text[0,37] value="Docs live at https://example.com/docs"
    children[1]: Break[37,39]
    children[2]: Text[39,48] value="next line"
  children[1]: Paragraph[50,79]
    children[0]: Text[50,73] value="see https://example.com"
    children[1]: Text[73,75] value="_"
    children[2]: Text[75,78] value="foo"
  children[2]: Paragraph[80,101]
    children[0]: Text[80,95] value="www.example.com"
    children[1]: Text[95,97] value="_"
    children[2]: Text[97,100] value="bar"
```

## prints {"mode":"beautify"}: code

```
Docs live at https://example.com/docs\
next line

see https://example.com\_foo

www.example.com\_bar
```

## prints {"mode":"copy"}: code

```
Docs live at https://example.com/docs\
next line

see https://example.com\_foo

www.example.com\_bar

```
