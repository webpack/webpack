## tokenizes: tokens

```
enter:setext-heading[0,10] enter:chunk-text[0,5] enter:data[0,5] exit:data[0,5] exit:chunk-text[0,5] enter:setext-heading-line[6,10] exit:setext-heading-line[6,10] exit:setext-heading[0,10] end=10
```

## parses: tree

```
Root[0,10]
  children: Heading[0,10] value=1 setext
    children: Text[0,5] value="[\\a]:"
```

## prints {"mode":"beautify"}: code

```
[\a]:
===
```

## prints {"mode":"copy"}: code

```
[\a]:
===

```
