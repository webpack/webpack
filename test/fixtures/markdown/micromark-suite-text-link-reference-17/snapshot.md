## tokenizes: tokens

```
enter:paragraph[0,12] enter:chunk-text[0,11] enter:data[0,11] exit:data[0,11] exit:chunk-text[0,11] exit:paragraph[0,12] enter:line-ending-blank[12,13] exit:line-ending-blank[12,13] enter:paragraph[13,36] enter:chunk-text[13,36] enter:data[13,19] exit:data[13,19] enter:data[19,24] exit:data[19,24] enter:data[24,31] exit:data[24,31] enter:data[31,36] exit:data[31,36] exit:chunk-text[13,36] exit:paragraph[13,36] end=36
```

## parses: tree

```
Root[0,36]
  children[0]: Definition[0,12] name="ref" value="ref" url[7,11]
  children[1]: Paragraph[13,36]
    children: LinkReference[13,36] name="ref" value="ref"
      children: Text[14,30] value="link [foo [bar]]"
```

## prints {"mode":"beautify"}: code

```
[ref]: /uri

[link [foo [bar]]][ref]
```
