## tokenizes: tokens

```
enter:paragraph[0,10] enter:chunk-text[0,9] enter:data[0,2] exit:data[0,2] enter:emphasis[2,9] enter:attention-sequence[2,3] exit:attention-sequence[2,3] enter:chunk-text[3,8] enter:emphasis[3,6] enter:attention-sequence[3,4] exit:attention-sequence[3,4] enter:chunk-text[4,5] enter:data[4,5] exit:data[4,5] exit:chunk-text[4,5] enter:attention-sequence[5,6] exit:attention-sequence[5,6] exit:emphasis[3,6] enter:data[6,8] exit:data[6,8] exit:chunk-text[3,8] enter:attention-sequence[8,9] exit:attention-sequence[8,9] exit:emphasis[2,9] exit:chunk-text[0,9] exit:paragraph[0,10] end=10
```

## parses: tree

```
Root[0,10]
  children: Paragraph[0,10]
    children[0]: Text[0,2] value="a*"
    children[1]: Emphasis[2,9]
      children[0]: Emphasis[3,6]
        children: Text[4,5] value="b"
      children[1]: Text[6,8] value=" c"
```

## prints {"mode":"beautify"}: code

```
a***b* c*
```

## prints {"mode":"copy"}: code

```
a***b* c*

```
