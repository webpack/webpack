## tokenizes: tokens

```
enter:paragraph[0,3] enter:chunk-text[0,2] enter:character-escape[0,2] exit:character-escape[0,2] exit:chunk-text[0,2] exit:paragraph[0,3] end=3
```

## parses: tree

```
Root[0,3]
  children: Paragraph[0,3]
    children: Text[0,2] value=">"
```

## prints {"mode":"beautify"}: code

```
\>
```

## prints {"mode":"copy"}: code

```
\>

```
