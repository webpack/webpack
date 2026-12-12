## tokenizes: tokens

```
enter:paragraph[0,13] enter:chunk-text[0,12] enter:emphasis[0,12] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,11] enter:link[1,11] enter:label-link[1,4] enter:label-marker[1,2] exit:label-marker[1,2] enter:label-text[2,3] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] exit:label-text[2,3] enter:label-marker[3,4] exit:label-marker[3,4] exit:label-link[1,4] enter:resource[4,11] enter:resource-destination[5,10] exit:resource-destination[5,10] exit:resource[4,11] exit:link[1,11] exit:chunk-text[1,11] enter:attention-sequence[11,12] exit:attention-sequence[11,12] exit:emphasis[0,12] exit:chunk-text[0,12] exit:paragraph[0,13] end=13
```

## parses: tree

```
Root[0,13]
  children: Paragraph[0,13]
    children: Emphasis[0,12] underscore
      children: Link[1,11] url[5,10]
        children: Text[2,3] value="x"
```

## prints {"mode":"beautify"}: code

```
_[x](/a_b_)_
```

## prints {"mode":"copy"}: code

```
_[x](/a_b_)_

```
