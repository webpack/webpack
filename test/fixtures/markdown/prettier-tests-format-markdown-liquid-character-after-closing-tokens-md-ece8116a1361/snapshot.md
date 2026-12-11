## tokenizes: tokens

```
enter:paragraph[0,19] enter:chunk-text[0,18] enter:data[0,18] exit:data[0,18] exit:chunk-text[0,18] exit:paragraph[0,19] enter:line-ending-blank[19,20] exit:line-ending-blank[19,20] enter:thematic-break[20,24] exit:thematic-break[20,24] enter:line-ending-blank[24,25] exit:line-ending-blank[24,25] enter:paragraph[25,71] enter:chunk-text[25,70] enter:data[25,70] exit:data[25,70] exit:chunk-text[25,70] exit:paragraph[25,71] end=71
```

## parses: tree

```
Root[0,71]
  children[0]: Paragraph[0,19]
    children: Text[0,18] value="{{ page.title\n}} a"
  children[1]: ThematicBreak[20,24]
  children[2]: Paragraph[25,71]
    children: Text[25,70] value="{%\nif user\n%} Hello, {{ user }}!\n{% endif %}"
```

## prints {"mode":"beautify"}: code

```
{{ page.title
}} a

---

\{\%
if user
\%\} Hello\, \{\{ user \}\}\!
\{\% endif \%\}
```
