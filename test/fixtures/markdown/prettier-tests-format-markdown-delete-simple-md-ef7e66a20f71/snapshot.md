## tokenizes: tokens

```
enter:paragraph[0,8] enter:chunk-text[0,7] enter:data[0,7] exit:data[0,7] exit:chunk-text[0,7] exit:paragraph[0,8] end=8
```

## parses: tree

```
Root[0,8]
  children: Paragraph[0,8]
    children: Text[0,7] value="~~123~~"
```

## prints {"mode":"beautify"}: code

```
~~123~~
```

## prints {"mode":"copy"}: code

```
~~123~~

```
