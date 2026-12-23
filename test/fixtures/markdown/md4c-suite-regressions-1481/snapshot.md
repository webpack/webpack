## tokenizes: tokens

```
enter:paragraph[0,11] enter:chunk-text[0,10] enter:data[0,3] exit:data[0,3] enter:data[3,4] exit:data[3,4] enter:emphasis[4,10] enter:attention-sequence[4,5] exit:attention-sequence[4,5] enter:chunk-text[5,9] enter:data[5,9] exit:data[5,9] exit:chunk-text[5,9] enter:attention-sequence[9,10] exit:attention-sequence[9,10] exit:emphasis[4,10] exit:chunk-text[0,10] exit:paragraph[0,11] enter:line-ending-blank[11,12] exit:line-ending-blank[11,12] enter:paragraph[12,23] enter:chunk-text[12,22] enter:data[12,22] exit:data[12,22] exit:chunk-text[12,22] exit:paragraph[12,23] end=23
```

## parses: tree

```
Root[0,23]
  children[0]: Paragraph[0,11]
    children[0]: LinkReference[0,7] name="*b" value="*b"
      children: Text[1,2] value="a"
    children[1]: Text[7,10] value=" c*"
  children[1]: Definition[12,23] name="*b" value="*b" url[18,22]
```

## prints {"mode":"beautify"}: code

```
[a][*b] c*

[*b]: /url
```

## prints {"mode":"copy"}: code

```
[a][*b] c*

[*b]: /url

```
