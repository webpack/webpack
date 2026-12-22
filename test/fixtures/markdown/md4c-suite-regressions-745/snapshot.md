## tokenizes: tokens

```
enter:paragraph[0,14] enter:chunk-text[0,13] enter:data[0,6] exit:data[0,6] enter:link[6,13] enter:label-link[6,11] enter:label-marker[6,7] exit:label-marker[6,7] enter:label-text[7,10] enter:chunk-text[7,10] enter:emphasis[7,10] enter:attention-sequence[7,8] exit:attention-sequence[7,8] enter:chunk-text[8,9] enter:data[8,9] exit:data[8,9] exit:chunk-text[8,9] enter:attention-sequence[9,10] exit:attention-sequence[9,10] exit:emphasis[7,10] exit:chunk-text[7,10] exit:label-text[7,10] enter:label-marker[10,11] exit:label-marker[10,11] exit:label-link[6,11] enter:resource[11,13] enter:resource-destination[12,12] exit:resource-destination[12,12] exit:resource[11,13] exit:link[6,13] exit:chunk-text[0,13] exit:paragraph[0,14] end=14
```

## parses: tree

```
Root[0,14]
  children: Paragraph[0,14]
    children[0]: Text[0,1] value="x"
    children[1]: Text[1,2] value="\n"
    children[2]: Text[2,4] value="|-"
    children[3]: Text[4,5] value="\n"
    children[4]: Text[5,6] value="|"
    children[5]: Link[6,13] url[12,12]
      children: Emphasis[7,10]
        children: Text[8,9] value="x"
```

## prints {"mode":"beautify"}: code

```
x
|-
|[*x*](<>)
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
| x |
| --- |
| [*x*](<>) |
```

## prints {"mode":"copy"}: code

```
x
|-
|[*x*]()

```
