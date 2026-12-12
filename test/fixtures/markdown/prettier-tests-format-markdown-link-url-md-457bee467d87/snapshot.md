## tokenizes: tokens

```
enter:paragraph[0,25] enter:chunk-text[0,24] enter:data[0,24] exit:data[0,24] exit:chunk-text[0,24] exit:paragraph[0,25] end=25
```

## parses: tree

```
Root[0,25]
  children: Paragraph[0,25]
    children: Text[0,24] value="https://www.example.com/"
```

## prints {"mode":"beautify"}: code

```
https://www.example.com/
```

## prints {"mode":"copy"}: code

```
https://www.example.com/

```
