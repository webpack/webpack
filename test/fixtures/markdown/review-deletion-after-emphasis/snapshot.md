## tokenizes: tokens

```
enter:paragraph[0,16] enter:chunk-text[0,15] enter:emphasis[0,3] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,2] enter:data[1,2] exit:data[1,2] exit:chunk-text[1,2] enter:attention-sequence[2,3] exit:attention-sequence[2,3] exit:emphasis[0,3] enter:data[3,8] exit:data[3,8] enter:emphasis[8,15] enter:attention-sequence[8,9] exit:attention-sequence[8,9] enter:chunk-text[9,14] enter:data[9,14] exit:data[9,14] exit:chunk-text[9,14] enter:attention-sequence[14,15] exit:attention-sequence[14,15] exit:emphasis[8,15] exit:chunk-text[0,15] exit:paragraph[0,16] end=16
```

## parses: tree

```
Root[0,16]
  children: Paragraph[0,16]
    children[0]: Emphasis[0,3]
      children: Text[1,2] value="z"
    children[1]: Text[3,8] value=" ~~a "
    children[2]: Emphasis[8,15]
      children: Text[9,14] value="b~~ c"
```

## prints {"mode":"beautify"}: code

```
*z* ~~a *b~~ c*
```

## prints {"mode":"copy"}: code

```
*z* ~~a *b~~ c*

```

## parses {"entry":"parseMarkdown","options":{"dialect":"gfm"}}: tree

```
Root[0,16]
  children: Paragraph[0,16]
    children[0]: Emphasis[0,3]
      children: Text[1,2] value="z"
    children[1]: Text[3,4] value=" "
    children[2]: Delete[4,12]
      children: Text[6,10] value="a *b"
    children[3]: Text[12,15] value=" c*"
```
