## tokenizes: tokens

```
enter:paragraph[0,19] enter:chunk-text[0,18] enter:data[0,6] exit:data[0,6] enter:strong[6,12] enter:attention-sequence[6,8] exit:attention-sequence[6,8] enter:chunk-text[8,10] enter:data[8,10] exit:data[8,10] exit:chunk-text[8,10] enter:attention-sequence[10,12] exit:attention-sequence[10,12] exit:strong[6,12] enter:data[12,18] exit:data[12,18] exit:chunk-text[0,18] exit:paragraph[0,19] end=19
```

## parses: tree

```
Root[0,19]
  children: Paragraph[0,19]
    children[0]: Text[0,6] value="1 < 2 "
    children[1]: Strong[6,12]
      children: Text[8,10] value="OR"
    children[2]: Text[12,18] value=" 4 > 3"
```

## prints {"mode":"beautify"}: code

```
1 < 2 **OR** 4 > 3
```

## prints {"mode":"copy"}: code

```
1 < 2 **OR** 4 > 3

```
