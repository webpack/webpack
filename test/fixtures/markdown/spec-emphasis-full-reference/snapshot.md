## tokenizes: tokens

```
enter:paragraph[0,13] enter:chunk-text[0,12] enter:emphasis[0,6] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,5] enter:data[1,5] exit:data[1,5] exit:chunk-text[1,5] enter:attention-sequence[5,6] exit:attention-sequence[5,6] exit:emphasis[0,6] enter:data[6,7] exit:data[6,7] enter:data[7,12] exit:data[7,12] exit:chunk-text[0,12] exit:paragraph[0,13] enter:line-ending-blank[13,14] exit:line-ending-blank[13,14] enter:paragraph[14,26] enter:chunk-text[14,25] enter:data[14,25] exit:data[14,25] exit:chunk-text[14,25] exit:paragraph[14,26] end=26
```

## parses: tree

```
Root[0,26]
  children[0]: Paragraph[0,13]
    children[0]: Text[0,1] value="*"
    children[1]: LinkReference[1,12] name="ref" value="ref"
      children: Text[2,6] value="foo*"
  children[1]: Definition[14,26] name="ref" value="ref" url[21,25]
```

## prints {"mode":"beautify"}: code

```
*[foo*][ref]

[ref]: /uri
```

## prints {"mode":"copy"}: code

```
*[foo*][ref]

[ref]: /uri

```
