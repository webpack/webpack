## tokenizes: tokens

```
enter:paragraph[0,10] enter:chunk-text[0,9] enter:data[0,7] exit:data[0,7] enter:data[7,9] exit:data[7,9] exit:chunk-text[0,9] exit:paragraph[0,10] end=10
```

## parses: tree

```
Root[0,10]
  children: Paragraph[0,10]
    children: Text[0,9] value="[hello][]"
```

## prints {"mode":"beautify"}: code

```
[hello][]
```

## prints {"mode":"copy"}: code

```
[hello][]

```
