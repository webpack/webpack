## tokenizes: tokens

```
enter:paragraph[0,20] enter:chunk-text[0,19] enter:strong[0,17] enter:attention-sequence[0,2] exit:attention-sequence[0,2] enter:chunk-text[2,15] enter:emphasis[2,12] enter:attention-sequence[2,3] exit:attention-sequence[2,3] enter:chunk-text[3,11] enter:emphasis[3,8] enter:attention-sequence[3,4] exit:attention-sequence[3,4] enter:chunk-text[4,7] enter:data[4,7] exit:data[4,7] exit:chunk-text[4,7] enter:attention-sequence[7,8] exit:attention-sequence[7,8] exit:emphasis[3,8] enter:data[8,11] exit:data[8,11] exit:chunk-text[3,11] enter:attention-sequence[11,12] exit:attention-sequence[11,12] exit:emphasis[2,12] enter:data[12,15] exit:data[12,15] exit:chunk-text[2,15] enter:attention-sequence[15,17] exit:attention-sequence[15,17] exit:strong[0,17] enter:data[17,19] exit:data[17,19] exit:chunk-text[0,19] exit:paragraph[0,20] end=20
```

## parses: tree

```
Root[0,20]
  children: Paragraph[0,20]
    children[0]: Strong[0,17]
      children[0]: Emphasis[2,12]
        children[0]: Emphasis[3,8]
          children: Text[4,7] value="foo"
        children[1]: Text[8,11] value="bar"
      children[1]: Text[12,15] value="baz"
    children[1]: Text[17,19] value="**"
```

## prints {"mode":"beautify"}: code

```
****foo*bar*baz****
```

## prints {"mode":"copy"}: code

```
****foo*bar*baz****

```
