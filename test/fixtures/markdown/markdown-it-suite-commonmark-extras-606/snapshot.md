## tokenizes: tokens

```
enter:setext-heading[0,9] enter:chunk-text[0,4] enter:data[0,4] exit:data[0,4] exit:chunk-text[0,4] enter:setext-heading-line[5,9] exit:setext-heading-line[5,9] exit:setext-heading[0,9] end=9
```

## parses: tree

```
Root[0,9]
  children: Heading[0,9] value=1 setext
    children: Text[0,4] value="[r]:"
```

## prints {"mode":"beautify"}: code

```
[r]:
===
```

## prints {"mode":"copy"}: code

```
[r]:
===

```
