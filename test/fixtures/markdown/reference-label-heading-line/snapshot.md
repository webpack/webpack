## tokenizes: tokens

```
enter:paragraph[0,15] enter:chunk-text[0,14] enter:data[0,3] exit:data[0,3] enter:data[3,14] exit:data[3,14] exit:chunk-text[0,14] exit:paragraph[0,15] enter:line-ending-blank[15,16] exit:line-ending-blank[15,16] enter:paragraph[16,28] enter:chunk-text[16,27] enter:data[16,27] exit:data[16,27] exit:chunk-text[16,27] exit:paragraph[16,28] end=28
```

## parses: tree

```
Root[0,28]
  children[0]: Paragraph[0,15]
    children: LinkReference[0,14] name="b # c" value="b\n# c"
      children: Text[1,2] value="a"
  children[1]: Definition[16,28] name="b # c" value="b # c" url[25,27]
```

## prints {"mode":"beautify"}: code

```
[a][b
    # c]

[b # c]: /u
```

## prints {"mode":"copy"}: code

```
[a][b
    # c]

[b # c]: /u

```
