## tokenizes: tokens

```
enter:atx-heading[0,8] enter:atx-heading-sequence[0,1] exit:atx-heading-sequence[0,1] enter:atx-heading-text[2,7] enter:chunk-text[2,7] enter:data[2,7] exit:data[2,7] exit:chunk-text[2,7] exit:atx-heading-text[2,7] exit:atx-heading[0,8] enter:paragraph[8,14] enter:chunk-text[8,13] enter:data[8,13] exit:data[8,13] exit:chunk-text[8,13] exit:paragraph[8,14] end=14
```

## parses: tree

```
Root[0,14]
  children[0]: Heading[0,8] value=1
    children: Text[2,7] value="foo \\"
  children[1]: Paragraph[8,14]
    children: Text[8,13] value="bar \\"
```

## prints {"mode":"beautify"}: code

```
# foo \

bar \
```

## prints {"mode":"copy"}: code

```
# foo \
bar \

```
