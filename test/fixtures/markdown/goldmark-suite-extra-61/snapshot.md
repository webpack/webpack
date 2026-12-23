## tokenizes: tokens

```
enter:paragraph[0,50] enter:chunk-text[0,49] enter:emphasis[0,49] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,48] enter:strong[1,10] enter:attention-sequence[1,3] exit:attention-sequence[1,3] enter:chunk-text[3,8] enter:data[3,8] exit:data[3,8] exit:chunk-text[3,8] enter:attention-sequence[8,10] exit:attention-sequence[8,10] exit:strong[1,10] enter:data[10,13] exit:data[10,13] enter:link[13,48] enter:label-link[13,30] enter:label-marker[13,14] exit:label-marker[13,14] enter:label-text[14,29] enter:chunk-text[14,29] enter:data[14,29] exit:data[14,29] exit:chunk-text[14,29] exit:label-text[14,29] enter:label-marker[29,30] exit:label-marker[29,30] exit:label-link[13,30] enter:resource[30,48] enter:resource-destination[31,47] exit:resource-destination[31,47] exit:resource[30,48] exit:link[13,48] exit:chunk-text[1,48] enter:attention-sequence[48,49] exit:attention-sequence[48,49] exit:emphasis[0,49] exit:chunk-text[0,49] exit:paragraph[0,50] end=50
```

## parses: tree

```
Root[0,50]
  children: Paragraph[0,50]
    children: Emphasis[0,49] underscore
      children[0]: Strong[1,10]
        children: Text[3,8] value="TL/DR"
      children[1]: Text[10,13] value=" - "
      children[2]: Link[13,48] url[31,47]
        children: Text[14,29] value="Go see summary."
```

## prints {"mode":"beautify"}: code

```
_**TL/DR** - [Go see summary.](#my-summary-area)_
```

## prints {"mode":"copy"}: code

```
_**TL/DR** - [Go see summary.](#my-summary-area)_

```
