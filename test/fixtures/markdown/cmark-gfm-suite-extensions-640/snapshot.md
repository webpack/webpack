## tokenizes: tokens

```
enter:paragraph[0,42] enter:chunk-text[0,41] enter:data[0,34] exit:data[0,34] enter:emphasis[34,37] enter:attention-sequence[34,35] exit:attention-sequence[34,35] enter:chunk-text[35,36] enter:data[35,36] exit:data[35,36] exit:chunk-text[35,36] enter:attention-sequence[36,37] exit:attention-sequence[36,37] exit:emphasis[34,37] enter:data[37,41] exit:data[37,41] exit:chunk-text[0,41] exit:paragraph[0,42] end=42
```

## parses: tree

```
Root[0,42]
  children: Paragraph[0,42]
    children[0]: Text[0,34] value="This shouldn't crash everything: ("
    children[1]: Emphasis[34,37] underscore
      children: Text[35,36] value="A"
    children[2]: Text[37,41] value="@_.A"
```

## prints {"mode":"beautify"}: code

```
This shouldn't crash everything: (_A_@_.A
```

## prints {"mode":"copy"}: code

```
This shouldn't crash everything: (_A_@_.A

```
