## tokenizes: tokens

```
enter:paragraph[0,8] enter:chunk-text[0,7] enter:emphasis[0,4] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,3] enter:data[1,3] exit:data[1,3] exit:chunk-text[1,3] enter:attention-sequence[3,4] exit:attention-sequence[3,4] exit:emphasis[0,4] enter:data[4,7] exit:data[4,7] exit:chunk-text[0,7] exit:paragraph[0,8] end=8
```

## parses: tree

```
Root[0,8]
  children: Paragraph[0,8]
    children[0]: Emphasis[0,4]
      children: Text[1,3] value="~a"
    children[1]: Text[4,7] value=" b~"
```

## prints {"mode":"beautify"}: code

```
*~a* b~
```

## prints {"mode":"copy"}: code

```
*~a* b~

```
