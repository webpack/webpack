## tokenizes: tokens

```
enter:paragraph[0,17] enter:chunk-text[0,16] enter:data[0,9] exit:data[0,9] enter:data[9,11] exit:data[9,11] enter:emphasis[11,14] enter:attention-sequence[11,12] exit:attention-sequence[11,12] enter:chunk-text[12,13] enter:data[12,13] exit:data[12,13] exit:chunk-text[12,13] enter:attention-sequence[13,14] exit:attention-sequence[13,14] exit:emphasis[11,14] enter:data[14,16] exit:data[14,16] exit:chunk-text[0,16] exit:paragraph[0,17] end=17
```

## parses: tree

```
Root[0,17]
  children: Paragraph[0,17]
    children[0]: Text[0,11] value="|Tot.....[^"
    children[1]: Emphasis[11,14] underscore
      children: Text[12,13] value="a"
    children[2]: Text[14,16] value="]|"
```

## prints {"mode":"beautify"}: code

```
|Tot.....[^_a_]|
```

## prints {"mode":"copy"}: code

```
|Tot.....[^_a_]|

```
