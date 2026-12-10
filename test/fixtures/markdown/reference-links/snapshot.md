## tokenizes: tokens

```
enter:paragraph[0,25] enter:chunk-text[0,24] enter:data[0,3] exit:data[0,3] enter:data[3,11] exit:data[3,11] enter:data[11,14] exit:data[11,14] enter:data[14,21] exit:data[14,21] enter:data[21,24] exit:data[21,24] exit:chunk-text[0,24] exit:paragraph[0,25] enter:line-ending-blank[25,26] exit:line-ending-blank[25,26] enter:paragraph[26,34] enter:chunk-text[26,33] enter:data[26,27] exit:data[26,27] enter:data[27,30] exit:data[27,30] enter:data[30,33] exit:data[30,33] exit:chunk-text[26,33] exit:paragraph[26,34] enter:line-ending-blank[34,35] exit:line-ending-blank[34,35] enter:paragraph[35,83] enter:chunk-text[35,82] enter:data[35,53] exit:data[35,53] enter:data[53,61] exit:data[53,61] enter:data[61,69] exit:data[61,69] enter:data[69,82] exit:data[69,82] exit:chunk-text[35,82] exit:paragraph[35,83] end=83
```

## parses: tree

```
Root[0,83]
  children[0]: Paragraph[0,25]
    children[0]: LinkReference[0,6] name="b" value="b"
      children: Text[1,2] value="a"
    children[1]: Text[6,11] value=" and "
    children[2]: LinkReference[11,16] name="c" value="c"
      children: Text[12,13] value="c"
    children[3]: Text[16,21] value=" and "
    children[4]: LinkReference[21,24] name="d" value="d"
      children: Text[22,23] value="d"
  children[1]: Paragraph[26,34]
    children: ImageReference[26,33] name="b" value="b"
      children: Text[28,29] value="e"
  children[2]: Definition[35,53] name="b" value="b" url[40,44] title[46,51]
  children[3]: Definition[53,61] name="c" value="c" url[58,60]
  children[4]: Definition[61,69] name="d" value="d" url[66,68]
  children[5]: Definition[69,83] name="e" value="e" url[74,82]
```

## prints {"mode":"minify"}: code

```
[a][b] and [c][] and [d]

![e][b]

[b]: /url "title"

[c]: /c

[d]: /d

[e]: /img.png
```

## prints {"mode":"beautify"}: code

```
[a][b] and [c][] and [d]

![e][b]

[b]: /url "title"

[c]: /c

[d]: /d

[e]: /img.png
```
