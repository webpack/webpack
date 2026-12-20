## tokenizes: tokens

```
enter:paragraph[0,28] enter:chunk-text[0,27] enter:data[0,27] exit:data[0,27] exit:chunk-text[0,27] exit:paragraph[0,28] end=28
```

## parses: tree

```
Root[0,28]
  children: Paragraph[0,28]
    children: Text[0,27] value="I     will      format   !!"
```

## prints {"mode":"beautify"}: code

```
I     will      format   !!
```

## prints {"mode":"copy"}: code

```
I     will      format   !!

```
