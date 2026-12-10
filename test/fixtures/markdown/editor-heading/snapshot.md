## tokenizes: tokens

```
enter:atx-heading[0,7] enter:atx-heading-sequence[0,1] exit:atx-heading-sequence[0,1] enter:atx-heading-text[2,6] enter:chunk-text[2,6] enter:data[2,6] exit:data[2,6] exit:chunk-text[2,6] exit:atx-heading-text[2,6] exit:atx-heading[0,7] end=7
```

## parses: tree

```
Root[0,7]
  children: Heading[0,7] value=1
    children: Text[2,6] value="body"
```

## prints {"mode":"minify"}: code

```
# body
```

## prints {"mode":"beautify"}: code

```
# body
```
