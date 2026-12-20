## tokenizes: tokens

```
enter:paragraph[0,10] enter:chunk-text[0,9] enter:data[0,9] exit:data[0,9] exit:chunk-text[0,9] exit:paragraph[0,10] end=10
```

## parses: tree

```
Root[0,10]
  children: Paragraph[0,10]
    children: Text[0,9] value="x ~~a~~ y"
```

## prints {"mode":"beautify"}: code

```
x ~~a~~ y
```

## prints {"mode":"copy"}: code

```
x ~~a~~ y

```
