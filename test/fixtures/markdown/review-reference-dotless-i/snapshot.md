## tokenizes: tokens

```
enter:paragraph[0,4] enter:chunk-text[0,3] enter:data[0,3] exit:data[0,3] exit:chunk-text[0,3] exit:paragraph[0,4] enter:line-ending-blank[4,5] exit:line-ending-blank[4,5] enter:paragraph[5,15] enter:chunk-text[5,14] enter:data[5,14] exit:data[5,14] exit:chunk-text[5,14] exit:paragraph[5,15] end=15
```

## parses: tree

```
Root[0,15]
  children[0]: Paragraph[0,4]
    children: LinkReference[0,3] name="i" value="ı"
      children: Text[1,2] value="ı"
  children[1]: Definition[5,15] name="i" value="i" url[10,14]
```

## prints {"mode":"beautify"}: code

```
[ı]

[i]: /url
```

## prints {"mode":"copy"}: code

```
[ı]

[i]: /url

```
