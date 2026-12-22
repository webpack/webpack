## tokenizes: tokens

```
enter:paragraph[0,12] enter:chunk-text[0,11] enter:data[0,11] exit:data[0,11] exit:chunk-text[0,11] exit:paragraph[0,12] enter:line-ending-blank[12,13] exit:line-ending-blank[12,13] enter:paragraph[13,25] enter:chunk-text[13,25] enter:emphasis[13,19] enter:attention-sequence[13,14] exit:attention-sequence[13,14] enter:chunk-text[14,18] enter:data[14,18] exit:data[14,18] exit:chunk-text[14,18] enter:attention-sequence[18,19] exit:attention-sequence[18,19] exit:emphasis[13,19] enter:data[19,20] exit:data[19,20] enter:data[20,25] exit:data[20,25] exit:chunk-text[13,25] exit:paragraph[13,25] end=25
```

## parses: tree

```
Root[0,25]
  children[0]: Definition[0,12] name="ref" value="ref" url[7,11]
  children[1]: Paragraph[13,25]
    children[0]: Text[13,14] value="*"
    children[1]: LinkReference[14,25] name="ref" value="ref"
      children: Text[15,19] value="foo*"
```

## prints {"mode":"beautify"}: code

```
[ref]: /uri

*[foo*][ref]
```
