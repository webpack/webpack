## tokenizes: tokens

```
enter:paragraph[0,13] enter:chunk-text[0,12] enter:data[0,6] exit:data[0,6] enter:data[6,12] exit:data[6,12] exit:chunk-text[0,12] exit:paragraph[0,13] end=13
```

## parses: tree

```
Root[0,13]
  children: Paragraph[0,13]
    children: Text[0,11] value="[<? x [<? x"
```

## prints {"mode":"beautify"}: code

```
[<? x [<? x
```

## prints {"mode":"copy"}: code

```
[<? x [<? x 

```
