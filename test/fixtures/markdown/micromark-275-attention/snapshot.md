## tokenizes: tokens

```
enter:paragraph[0,24] enter:chunk-text[0,24] enter:data[0,24] exit:data[0,24] exit:chunk-text[0,24] exit:paragraph[0,24] end=24
```

## parses: tree

```
Root[0,24]
  children: Paragraph[0,24]
    children: Text[0,23] value="a* a* a* a* a* a* a* a*"
```

## prints {"mode":"beautify"}: code

```
a* a* a* a* a* a* a* a*
```

## prints {"mode":"copy"}: code

```
a* a* a* a* a* a* a* a* 
```
