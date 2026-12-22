## tokenizes: tokens

```
enter:thematic-break[0,4] exit:thematic-break[0,4] enter:atx-heading[4,15] enter:atx-heading-sequence[4,7] exit:atx-heading-sequence[4,7] enter:atx-heading-text[8,15] enter:chunk-text[8,15] enter:data[8,15] exit:data[8,15] exit:chunk-text[8,15] exit:atx-heading-text[8,15] exit:atx-heading[4,15] end=15
```

## parses: tree

```
Root[0,15]
  children[0]: ThematicBreak[0,4]
  children[1]: Heading[4,15] value=3
    children: Text[8,15] value="Heading"
```

## prints {"mode":"beautify"}: code

```
***

### Heading
```

## prints {"mode":"copy"}: code

```
***
### Heading
```
