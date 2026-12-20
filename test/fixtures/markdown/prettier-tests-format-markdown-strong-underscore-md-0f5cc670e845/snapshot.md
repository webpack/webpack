## tokenizes: tokens

```
enter:paragraph[0,8] enter:chunk-text[0,7] enter:strong[0,7] enter:attention-sequence[0,2] exit:attention-sequence[0,2] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] enter:attention-sequence[5,7] exit:attention-sequence[5,7] exit:strong[0,7] exit:chunk-text[0,7] exit:paragraph[0,8] end=8
```

## parses: tree

```
Root[0,8]
  children: Paragraph[0,8]
    children: Strong[0,7] underscore
      children: Text[2,5] value="123"
```

## prints {"mode":"beautify"}: code

```
__123__
```

## prints {"mode":"copy"}: code

```
__123__

```
