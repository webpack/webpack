## tokenizes: tokens

```
enter:paragraph[0,29] enter:chunk-text[0,28] enter:emphasis[0,22] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,21] enter:data[1,21] exit:data[1,21] exit:chunk-text[1,21] enter:attention-sequence[21,22] exit:attention-sequence[21,22] exit:emphasis[0,22] enter:hard-break-escape[22,24] exit:hard-break-escape[22,24] enter:data[24,28] exit:data[24,28] exit:chunk-text[0,28] exit:paragraph[0,29] end=29
```

## parses: tree

```
Root[0,29]
  children: Paragraph[0,29]
    children[0]: Emphasis[0,22]
      children: Text[1,21] value="failed to be italic!"
    children[1]: Break[22,24]
    children[2]: Text[24,28] value="text"
```

## prints {"mode":"beautify"}: code

```
*failed to be italic!*\
text
```

## prints {"mode":"copy"}: code

```
*failed to be italic!*\
text

```
