## tokenizes: tokens

```
enter:paragraph[0,10] enter:chunk-text[0,9] enter:data[0,1] exit:data[0,1] enter:data[1,2] exit:data[1,2] enter:data[2,9] exit:data[2,9] exit:chunk-text[0,9] exit:paragraph[0,10] enter:line-ending-blank[10,11] exit:line-ending-blank[10,11] enter:paragraph[11,27] enter:chunk-text[11,26] enter:data[11,12] exit:data[11,12] enter:data[12,13] exit:data[12,13] enter:data[13,26] exit:data[13,26] exit:chunk-text[11,26] exit:paragraph[11,27] end=27
```

## parses: tree

```
Root[0,27]
  children[0]: Paragraph[0,10]
    children: Text[0,9] value="[[[foo]]]"
  children[1]: Paragraph[11,27]
    children: Text[11,26] value="[[[foo]]]: /url"
```

## prints {"mode":"beautify"}: code

```
[[[foo]]]

[[[foo]]]: /url
```

## prints {"mode":"copy"}: code

```
[[[foo]]]

[[[foo]]]: /url

```
