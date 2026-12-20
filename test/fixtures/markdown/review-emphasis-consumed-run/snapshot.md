## tokenizes: tokens

```
enter:paragraph[0,9] enter:chunk-text[0,8] enter:emphasis[0,3] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,2] enter:data[1,2] exit:data[1,2] exit:chunk-text[1,2] enter:attention-sequence[2,3] exit:attention-sequence[2,3] exit:emphasis[0,3] enter:strong[3,8] enter:attention-sequence[3,5] exit:attention-sequence[3,5] enter:chunk-text[5,6] enter:data[5,6] exit:data[5,6] exit:chunk-text[5,6] enter:attention-sequence[6,8] exit:attention-sequence[6,8] exit:strong[3,8] exit:chunk-text[0,8] exit:paragraph[0,9] end=9
```

## parses: tree

```
Root[0,9]
  children: Paragraph[0,9]
    children[0]: Emphasis[0,3]
      children: Text[1,2] value="a"
    children[1]: Strong[3,8]
      children: Text[5,6] value="b"
```

## prints {"mode":"beautify"}: code

```
*a***b**
```

## prints {"mode":"copy"}: code

```
*a***b**

```
