## tokenizes: tokens

```
enter:paragraph[0,14] enter:chunk-text[0,13] enter:data[0,4] exit:data[0,4] enter:character-escape[4,6] exit:character-escape[4,6] enter:data[6,13] exit:data[6,13] exit:chunk-text[0,13] exit:paragraph[0,14] enter:line-ending-blank[14,15] exit:line-ending-blank[14,15] enter:paragraph[15,27] enter:chunk-text[15,27] enter:data[15,20] exit:data[15,20] enter:data[20,24] exit:data[20,24] enter:character-escape[24,26] exit:character-escape[24,26] enter:data[26,27] exit:data[26,27] exit:chunk-text[15,27] exit:paragraph[15,27] end=27
```

## parses: tree

```
Root[0,27]
  children[0]: Definition[0,14] name="ref\\[" value="ref\\[" url[9,13]
  children[1]: Paragraph[15,27]
    children: LinkReference[15,27] name="ref\\[" value="ref\\["
      children: Text[16,19] value="foo"
```

## prints {"mode":"beautify"}: code

```
[ref\[]: /uri

[foo][ref\[]
```
