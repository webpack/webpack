## tokenizes: tokens

```
enter:paragraph[0,15] enter:chunk-text[0,14] enter:data[0,14] exit:data[0,14] exit:chunk-text[0,14] exit:paragraph[0,15] end=15
```

## parses: tree

```
Root[0,15]
  children: Paragraph[0,15]
    children: Text[0,14] value="[^alpha bravo]"
```

## prints {"mode":"beautify"}: code

```
[^alpha bravo]
```

## prints {"mode":"copy"}: code

```
[^alpha bravo]

```
