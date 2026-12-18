## tokenizes: tokens

```
enter:paragraph[0,11] enter:chunk-text[0,10] enter:data[0,3] exit:data[0,3] enter:emphasis[3,7] enter:attention-sequence[3,4] exit:attention-sequence[3,4] enter:chunk-text[4,6] enter:data[4,6] exit:data[4,6] exit:chunk-text[4,6] enter:attention-sequence[6,7] exit:attention-sequence[6,7] exit:emphasis[3,7] enter:data[7,10] exit:data[7,10] exit:chunk-text[0,10] exit:paragraph[0,11] end=11
```

## parses: tree

```
Root[0,11]
  children: Paragraph[0,11]
    children[0]: Text[0,3] value="~x "
    children[1]: Emphasis[3,7]
      children: Text[4,6] value="~a"
    children[2]: Text[7,10] value=" b~"
```

## prints {"mode":"beautify"}: code

```
~x *~a* b~
```

## prints {"mode":"copy"}: code

```
~x *~a* b~

```

## parses {"entry":"parseMarkdown","options":{"dialect":"gfm"}}: tree

```
Root[0,11]
  children: Paragraph[0,11]
    children: Delete[0,10]
      children[0]: Text[1,3] value="x "
      children[1]: Emphasis[3,7]
        children: Text[4,6] value="~a"
      children[2]: Text[7,9] value=" b"
```
