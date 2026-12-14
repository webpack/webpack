## tokenizes: tokens

```
enter:paragraph[0,13] enter:chunk-text[0,12] enter:data[0,5] exit:data[0,5] enter:data[5,9] exit:data[5,9] enter:character-escape[9,11] exit:character-escape[9,11] enter:data[11,12] exit:data[11,12] exit:chunk-text[0,12] exit:paragraph[0,13] enter:line-ending-blank[13,14] exit:line-ending-blank[13,14] enter:paragraph[14,28] enter:chunk-text[14,27] enter:data[14,18] exit:data[14,18] enter:character-escape[18,20] exit:character-escape[18,20] enter:data[20,27] exit:data[20,27] exit:chunk-text[14,27] exit:paragraph[14,28] end=28
```

## parses: tree

```
Root[0,28]
  children[0]: Paragraph[0,13]
    children: LinkReference[0,12] name="ref\\[" value="ref\\["
      children: Text[1,4] value="foo"
  children[1]: Definition[14,28] name="ref\\[" value="ref\\[" url[23,27]
```

## prints {"mode":"beautify"}: code

```
[foo][ref\[]

[ref\[]: /uri
```

## prints {"mode":"copy"}: code

```
[foo][ref\[]

[ref\[]: /uri

```
