## tokenizes: tokens

```
enter:paragraph[0,8] enter:chunk-text[0,7] enter:emphasis[0,3] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,2] enter:data[1,2] exit:data[1,2] exit:chunk-text[1,2] enter:attention-sequence[2,3] exit:attention-sequence[2,3] exit:emphasis[0,3] enter:data[3,7] exit:data[3,7] exit:chunk-text[0,7] exit:paragraph[0,8] end=8
```

## parses: tree

```
Root[0,8]
  children: Paragraph[0,8]
    children[0]: Emphasis[0,3]
      children: Text[1,2] value="a"
    children[1]: Text[3,7] value="**b*"
```

## prints {"mode":"beautify"}: code

```
*a***b*
```

## prints {"mode":"copy"}: code

```
*a***b*

```
