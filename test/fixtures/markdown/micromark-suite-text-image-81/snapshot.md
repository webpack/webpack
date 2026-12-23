## tokenizes: tokens

```
enter:paragraph[0,12] enter:chunk-text[0,11] enter:data[0,11] exit:data[0,11] exit:chunk-text[0,11] exit:paragraph[0,12] enter:line-ending-blank[12,13] exit:line-ending-blank[12,13] enter:paragraph[13,24] enter:chunk-text[13,24] enter:data[13,14] exit:data[13,14] enter:data[14,19] exit:data[14,19] enter:data[19,24] exit:data[19,24] exit:chunk-text[13,24] exit:paragraph[13,24] end=24
```

## parses: tree

```
Root[0,24]
  children[0]: Definition[0,12] name="bar" value="bar" url[7,11]
  children[1]: Paragraph[13,24]
    children: ImageReference[13,24] name="bar" value="bar"
      children: Text[15,18] value="foo"
```

## prints {"mode":"beautify"}: code

```
[bar]: /url

![foo][bar]
```
