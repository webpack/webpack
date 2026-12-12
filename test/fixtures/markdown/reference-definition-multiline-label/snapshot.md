## tokenizes: tokens

```
enter:paragraph[0,6] enter:chunk-text[0,5] enter:data[0,5] exit:data[0,5] exit:chunk-text[0,5] exit:paragraph[0,6] enter:line-ending-blank[6,7] exit:line-ending-blank[6,7] enter:paragraph[7,17] enter:chunk-text[7,16] enter:data[7,16] exit:data[7,16] exit:chunk-text[7,16] exit:paragraph[7,17] end=17
```

## parses: tree

```
Root[0,17]
  children[0]: Paragraph[0,6]
    children: LinkReference[0,5] name="a b" value="a b"
      children: Text[1,4] value="a b"
  children[1]: Definition[7,17] name="a b" value="a\nb" url[14,16]
```

## prints {"mode":"beautify"}: code

```
[a b]

[a
b]: /u
```

## prints {"mode":"copy"}: code

```
[a b]

[a
b]: /u

```
