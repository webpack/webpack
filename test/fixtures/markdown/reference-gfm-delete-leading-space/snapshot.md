## tokenizes: tokens

```
enter:paragraph[0,11] enter:chunk-text[0,10] enter:data[0,10] exit:data[0,10] exit:chunk-text[0,10] exit:paragraph[0,11] end=11
```

## parses: tree

```
Root[0,11]
  children: Paragraph[0,11]
    children: Text[0,10] value="x ~~ a~~ y"
```

## prints {"mode":"beautify"}: code

```
x ~~ a~~ y
```

## prints {"mode":"copy"}: code

```
x ~~ a~~ y

```
