## tokenizes: tokens

```
enter:paragraph[0,24] enter:chunk-text[0,23] enter:emphasis[0,6] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,5] enter:data[1,5] exit:data[1,5] exit:chunk-text[1,5] enter:attention-sequence[5,6] exit:attention-sequence[5,6] exit:emphasis[0,6] enter:data[6,7] exit:data[6,7] enter:link[7,23] enter:label-link[7,13] enter:label-marker[7,8] exit:label-marker[7,8] enter:label-text[8,12] enter:chunk-text[8,12] enter:data[8,12] exit:data[8,12] exit:chunk-text[8,12] exit:label-text[8,12] enter:label-marker[12,13] exit:label-marker[12,13] exit:label-link[7,13] enter:resource[13,23] enter:resource-destination[14,22] exit:resource-destination[14,22] exit:resource[13,23] exit:link[7,23] exit:chunk-text[0,23] exit:paragraph[0,24] end=24
```

## parses: tree

```
Root[0,24]
  children: Paragraph[0,24]
    children[0]: Emphasis[0,6]
      children: Text[1,5] value="text"
    children[1]: Text[6,7] value=" "
    children[2]: Link[7,23] url[14,22]
      children: Text[8,12] value="link"
```

## prints {"mode":"beautify"}: code

```
*text* [link](#section)
```

## prints {"mode":"copy"}: code

```
*text* [link](#section)

```
