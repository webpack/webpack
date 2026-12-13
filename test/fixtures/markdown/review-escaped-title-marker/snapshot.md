## tokenizes: tokens

```
enter:paragraph[0,28] enter:chunk-text[0,27] enter:data[0,17] exit:data[0,17] enter:character-escape[17,19] exit:character-escape[17,19] enter:data[19,27] exit:data[19,27] exit:chunk-text[0,27] exit:paragraph[0,28] enter:line-ending-blank[28,29] exit:line-ending-blank[28,29] enter:paragraph[29,33] enter:chunk-text[29,32] enter:data[29,32] exit:data[29,32] exit:chunk-text[29,32] exit:paragraph[29,33] end=33
```

## parses: tree

```
Root[0,33]
  children[0]: Definition[0,28] name="y" value="y" url[5,9] title[11,26]
  children[1]: Paragraph[29,33]
    children: LinkReference[29,32] name="y" value="y"
      children: Text[30,31] value="y"
```

## prints {"mode":"beautify"}: code

```
[y]: /url "first&#10;> second"

[y]
```

## prints {"mode":"copy"}: code

```
[y]: /url "first
\> second"

[y]

```
