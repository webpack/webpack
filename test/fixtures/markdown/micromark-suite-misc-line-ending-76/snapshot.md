## tokenizes: tokens

```
enter:thematic-break[0,4] exit:thematic-break[0,4] enter:line-ending-blank[4,5] exit:line-ending-blank[4,5] enter:line-ending-blank[5,6] exit:line-ending-blank[5,6] enter:atx-heading[6,18] enter:atx-heading-sequence[6,9] exit:atx-heading-sequence[6,9] enter:atx-heading-text[10,17] enter:chunk-text[10,17] enter:data[10,17] exit:data[10,17] exit:chunk-text[10,17] exit:atx-heading-text[10,17] exit:atx-heading[6,18] end=18
```

## parses: tree

```
Root[0,18]
  children[0]: ThematicBreak[0,4]
  children[1]: Heading[6,18] value=3
    children: Text[10,17] value="Heading"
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
