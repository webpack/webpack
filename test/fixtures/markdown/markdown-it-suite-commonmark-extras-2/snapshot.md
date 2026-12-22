## tokenizes: tokens

```
enter:paragraph[0,21] enter:chunk-text[0,20] enter:data[0,2] exit:data[0,2] enter:emphasis[2,20] enter:attention-sequence[2,3] exit:attention-sequence[2,3] enter:chunk-text[3,19] enter:strong[3,19] enter:attention-sequence[3,5] exit:attention-sequence[3,5] enter:chunk-text[5,17] enter:data[5,10] exit:data[5,10] enter:emphasis[10,17] enter:attention-sequence[10,11] exit:attention-sequence[10,11] enter:chunk-text[11,16] enter:data[11,16] exit:data[11,16] exit:chunk-text[11,16] enter:attention-sequence[16,17] exit:attention-sequence[16,17] exit:emphasis[10,17] exit:chunk-text[5,17] enter:attention-sequence[17,19] exit:attention-sequence[17,19] exit:strong[3,19] exit:chunk-text[3,19] enter:attention-sequence[19,20] exit:attention-sequence[19,20] exit:emphasis[2,20] exit:chunk-text[0,20] exit:paragraph[0,21] end=21
```

## parses: tree

```
Root[0,21]
  children: Paragraph[0,21]
    children[0]: Text[0,2] value="**"
    children[1]: Emphasis[2,20]
      children: Strong[3,19]
        children[0]: Text[5,10] value="Hello"
        children[1]: Emphasis[10,17]
          children: Text[11,16] value="world"
```

## prints {"mode":"beautify"}: code

```
*****Hello*world****
```

## prints {"mode":"copy"}: code

```
*****Hello*world****

```
