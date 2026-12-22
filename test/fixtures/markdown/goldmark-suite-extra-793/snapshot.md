## tokenizes: tokens

```
enter:paragraph[0,11] enter:chunk-text[0,10] enter:link[0,10] enter:label-link[0,7] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,6] enter:chunk-text[1,6] enter:emphasis[1,6] enter:attention-sequence[1,2] exit:attention-sequence[1,2] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] enter:attention-sequence[5,6] exit:attention-sequence[5,6] exit:emphasis[1,6] exit:chunk-text[1,6] exit:label-text[1,6] enter:label-marker[6,7] exit:label-marker[6,7] exit:label-link[0,7] enter:resource[7,10] enter:resource-destination[8,9] exit:resource-destination[8,9] exit:resource[7,10] exit:link[0,10] exit:chunk-text[0,10] exit:paragraph[0,11] end=11
```

## parses: tree

```
Root[0,11]
  children: Paragraph[0,11]
    children: Link[0,10] url[8,9]
      children: Emphasis[1,6]
        children: Text[2,5] value="[a]"
```

## prints {"mode":"beautify"}: code

```
[*[a]*](b)
```

## prints {"mode":"copy"}: code

```
[*[a]*](b)

```
