## tokenizes: tokens

```
enter:paragraph[0,12] enter:chunk-text[0,11] enter:data[0,11] exit:data[0,11] exit:chunk-text[0,11] exit:paragraph[0,12] end=12
```

## parses: tree

```
Root[0,12]
  children: Paragraph[0,12]
    children: Text[0,11] value="&#X0000041;"
```

## prints {"mode":"beautify"}: code

```
&#X0000041;
```

## prints {"mode":"copy"}: code

```
&#X0000041;

```
