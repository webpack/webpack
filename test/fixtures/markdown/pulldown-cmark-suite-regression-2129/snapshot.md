## tokenizes: tokens

```
enter:list-ordered[0,212] enter:list-item[0,212] enter:list-item-prefix[0,2] enter:list-item-value[0,1] exit:list-item-value[0,1] enter:list-item-marker[1,2] exit:list-item-marker[1,2] exit:list-item-prefix[0,2] enter:chunk-text[6,96] enter:data[6,96] exit:data[6,96] exit:chunk-text[6,96] enter:chunk-text[100,179] enter:data[100,179] exit:data[100,179] exit:chunk-text[100,179] enter:chunk-text[183,211] enter:data[183,203] exit:data[183,203] enter:emphasis[203,210] enter:attention-sequence[203,204] exit:attention-sequence[203,204] enter:chunk-text[204,209] enter:data[204,209] exit:data[204,209] exit:chunk-text[204,209] enter:attention-sequence[209,210] exit:attention-sequence[209,210] exit:emphasis[203,210] enter:data[210,211] exit:data[210,211] exit:chunk-text[183,211] exit:list-item[0,212] exit:list-ordered[0,212] end=212
```

## parses: tree

```
Root[0,212]
  children: List[0,212] value=1 ordered
    children: ListItem[0,212]
      children: Paragraph[6,212]
        children[0]: Text[9,96] value="pulldown-cmark used to think this was code, but commonmark.js and commonmark-hs didn't."
        children[1]: Text[96,97] value="\n"
        children[2]: Text[103,179] value="The dot in the list marker is at column two, so the child paragraph actually"
        children[3]: Text[179,180] value="\n"
        children[4]: Text[186,203] value="starts in column "
        children[5]: Emphasis[203,210]
          children: Text[204,209] value="three"
        children[6]: Text[210,211] value="."
```

## prints {"mode":"beautify"}: code

```
1. pulldown-cmark used to think this was code, but commonmark.js and commonmark-hs didn't.
   The dot in the list marker is at column two, so the child paragraph actually
   starts in column *three*.
```

## prints {"mode":"copy"}: code

```
1.
      pulldown-cmark used to think this was code, but commonmark.js and commonmark-hs didn't.
      The dot in the list marker is at column two, so the child paragraph actually
      starts in column *three*.

```
