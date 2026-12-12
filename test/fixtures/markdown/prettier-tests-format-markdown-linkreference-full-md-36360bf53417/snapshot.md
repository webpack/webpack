## tokenizes: tokens

```
enter:paragraph[0,15] enter:chunk-text[0,14] enter:data[0,7] exit:data[0,7] enter:data[7,14] exit:data[7,14] exit:chunk-text[0,14] exit:paragraph[0,15] end=15
```

## parses: tree

```
Root[0,15]
  children: Paragraph[0,15]
    children: Text[0,14] value="[hello][world]"
```

## prints {"mode":"beautify"}: code

```
[hello][world]
```

## prints {"mode":"copy"}: code

```
[hello][world]

```
