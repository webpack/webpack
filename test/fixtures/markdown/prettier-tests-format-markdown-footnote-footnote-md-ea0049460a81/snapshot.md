## tokenizes: tokens

```
enter:paragraph[0,10] enter:chunk-text[0,9] enter:data[0,1] exit:data[0,1] enter:data[1,9] exit:data[1,9] exit:chunk-text[0,9] exit:paragraph[0,10] end=10
```

## parses: tree

```
Root[0,10]
  children: Paragraph[0,10]
    children: Text[0,9] value="^[inline]"
```

## prints {"mode":"beautify"}: code

```
^[inline]
```

## prints {"mode":"copy"}: code

```
^[inline]

```
