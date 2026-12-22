## tokenizes: tokens

```
enter:paragraph[0,18] enter:chunk-text[0,18] enter:data[0,18] exit:data[0,18] exit:chunk-text[0,18] exit:paragraph[0,18] end=18
```

## parses: tree

```
Root[0,18]
  children: Paragraph[0,18]
    children: Text[0,18] value="<asd@.example.com>"
```

## prints {"mode":"beautify"}: code

```
<asd@.example.com>
```
