## tokenizes: tokens

```
enter:paragraph[0,25] enter:chunk-text[0,24] enter:data[0,21] exit:data[0,21] enter:emphasis[21,24] enter:attention-sequence[21,22] exit:attention-sequence[21,22] enter:chunk-text[22,23] enter:data[22,23] exit:data[22,23] exit:chunk-text[22,23] enter:attention-sequence[23,24] exit:attention-sequence[23,24] exit:emphasis[21,24] exit:chunk-text[0,24] exit:paragraph[0,25] end=25
```

## parses: tree

```
Root[0,25]
  children: Paragraph[0,25]
    children[0]: Text[0,21] value="** not strong ** and "
    children[1]: Emphasis[21,24]
      children: Text[22,23] value="a"
```

## prints {"mode":"beautify"}: code

```
** not strong ** and *a*
```

## prints {"mode":"copy"}: code

```
** not strong ** and *a*

```
