## tokenizes: tokens

```
enter:paragraph[0,19] enter:chunk-text[0,18] enter:data[0,18] exit:data[0,18] exit:chunk-text[0,18] exit:paragraph[0,19] enter:thematic-break[19,26] exit:thematic-break[19,26] enter:paragraph[26,28] enter:chunk-text[26,27] enter:data[26,27] exit:data[26,27] exit:chunk-text[26,27] exit:paragraph[26,28] enter:line-ending-blank[28,29] exit:line-ending-blank[28,29] enter:paragraph[29,35] enter:chunk-text[29,34] enter:data[29,34] exit:data[29,34] exit:chunk-text[29,34] exit:paragraph[29,35] end=35
```

## parses: tree

```
Root[0,35]
  children[0]: Paragraph[0,19]
    children: Text[0,18] value="[foo]: /url 'title"
  children[1]: ThematicBreak[19,26]
  children[2]: Paragraph[26,28]
    children: Text[26,27] value="'"
  children[3]: Paragraph[29,35]
    children: Text[29,34] value="[foo]"
```

## prints {"mode":"beautify"}: code

```
[foo]: /url 'title

***

'

[foo]
```

## prints {"mode":"copy"}: code

```
[foo]: /url 'title
 - - -
'

[foo]

```
