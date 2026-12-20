## tokenizes: tokens

```
enter:paragraph[0,6] enter:chunk-text[0,5] enter:emphasis[0,5] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,4] enter:data[1,4] exit:data[1,4] exit:chunk-text[1,4] enter:attention-sequence[4,5] exit:attention-sequence[4,5] exit:emphasis[0,5] exit:chunk-text[0,5] exit:paragraph[0,6] end=6
```

## parses: tree

```
Root[0,6]
  children: Paragraph[0,6]
    children: Emphasis[0,5] underscore
      children: Text[1,4] value="123"
```

## prints {"mode":"beautify"}: code

```
_123_
```

## prints {"mode":"copy"}: code

```
_123_

```
