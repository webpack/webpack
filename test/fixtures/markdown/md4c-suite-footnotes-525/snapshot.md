## tokenizes: tokens

```
enter:paragraph[0,9] enter:chunk-text[0,8] enter:data[0,3] exit:data[0,3] enter:data[3,8] exit:data[3,8] exit:chunk-text[0,8] exit:paragraph[0,9] enter:line-ending-blank[9,10] exit:line-ending-blank[9,10] enter:paragraph[10,47] enter:chunk-text[10,46] enter:data[10,33] exit:data[10,33] enter:data[33,46] exit:data[33,46] exit:chunk-text[10,46] exit:paragraph[10,47] end=47
```

## parses: tree

```
Root[0,47]
  children[0]: Paragraph[0,9]
    children: Text[0,8] value="See[^1]."
  children[1]: Definition[10,33] name="^a b" value="^a b" url[18,32]
  children[2]: Paragraph[33,47]
    children: Text[33,46] value="[^1]: A note."
```

## prints {"mode":"beautify"}: code

```
See[^1].

[^a b]: not-a-footnote

[^1]: A note.
```

## prints {"mode":"copy"}: code

```
See[^1].

[^a b]: not-a-footnote
[^1]: A note.

```
