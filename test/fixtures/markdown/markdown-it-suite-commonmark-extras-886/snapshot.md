## tokenizes: tokens

```
enter:paragraph[0,34] enter:chunk-text[0,33] enter:label-image[0,33] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-link[1,22] enter:label-marker[1,2] exit:label-marker[1,2] enter:label-text[2,21] enter:chunk-text[2,21] enter:data[2,6] exit:data[2,6] enter:emphasis[6,11] enter:attention-sequence[6,7] exit:attention-sequence[6,7] enter:chunk-text[7,10] enter:data[7,10] exit:data[7,10] exit:chunk-text[7,10] enter:attention-sequence[10,11] exit:attention-sequence[10,11] exit:emphasis[6,11] enter:data[11,12] exit:data[11,12] enter:code-text[12,17] enter:code-text-sequence[12,13] exit:code-text-sequence[12,13] enter:code-text-data[13,16] exit:code-text-data[13,16] enter:code-text-sequence[16,17] exit:code-text-sequence[16,17] exit:code-text[12,17] enter:data[17,21] exit:data[17,21] exit:chunk-text[2,21] exit:label-text[2,21] enter:label-marker[21,22] exit:label-marker[21,22] exit:label-link[1,22] enter:resource[22,33] enter:resource-destination[23,32] exit:resource-destination[23,32] exit:resource[22,33] exit:label-image[0,33] exit:chunk-text[0,33] exit:paragraph[0,34] end=34
```

## parses: tree

```
Root[0,34]
  children: Paragraph[0,34]
    children: Image[0,33] url[23,32]
      children[0]: Text[2,6] value="foo "
      children[1]: Emphasis[6,11]
        children: Text[7,10] value="bar"
      children[2]: Text[11,12] value=" "
      children[3]: InlineCode[12,17] value="baz"
      children[4]: Text[17,21] value=" bla"
```

## prints {"mode":"beautify"}: code

```
![foo *bar* `baz` bla](image.png)
```

## prints {"mode":"copy"}: code

```
![foo *bar* `baz` bla](image.png)

```
