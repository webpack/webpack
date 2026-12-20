## tokenizes: tokens

```
enter:paragraph[0,12] enter:chunk-text[0,11] enter:data[0,4] exit:data[0,4] enter:emphasis[4,11] enter:attention-sequence[4,5] exit:attention-sequence[4,5] enter:chunk-text[5,10] enter:data[5,10] exit:data[5,10] exit:chunk-text[5,10] enter:attention-sequence[10,11] exit:attention-sequence[10,11] exit:emphasis[4,11] exit:chunk-text[0,11] exit:paragraph[0,12] end=12
```

## parses: tree

```
Root[0,12]
  children: Paragraph[0,12]
    children[0]: Text[0,4] value="~~a "
    children[1]: Emphasis[4,11]
      children: Text[5,10] value="b~~ c"
```

## prints {"mode":"beautify"}: code

```
~~a *b~~ c*
```

## prints {"mode":"copy"}: code

```
~~a *b~~ c*

```

## parses {"entry":"parseMarkdown","options":{"dialect":"gfm"}}: tree

```
Root[0,12]
  children: Paragraph[0,12]
    children[0]: Delete[0,8]
      children: Text[2,6] value="a *b"
    children[1]: Text[8,11] value=" c*"
```
