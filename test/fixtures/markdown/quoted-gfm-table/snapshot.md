## tokenizes: tokens

```
enter:block-quote[0,24] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,7] enter:data[2,7] exit:data[2,7] exit:chunk-text[2,7] enter:block-quote-prefix[8,10] exit:block-quote-prefix[8,10] enter:chunk-text[10,15] enter:data[10,15] exit:data[10,15] exit:chunk-text[10,15] enter:block-quote-prefix[16,18] exit:block-quote-prefix[16,18] enter:chunk-text[18,23] enter:data[18,23] exit:data[18,23] exit:chunk-text[18,23] exit:block-quote[0,24] end=24
```

## parses: tree

```
Root[0,24]
  children: Blockquote[0,24]
    children: Paragraph[2,24]
      children[0]: Text[2,7] value="|a|b|"
      children[1]: Text[7,8] value="\n"
      children[2]: Text[10,15] value="|-|-|"
      children[3]: Text[15,16] value="\n"
      children[4]: Text[18,23] value="|1|2|"
```

## prints {"mode":"beautify"}: code

```
> |a|b|
> |-|-|
> |1|2|
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
> | a | b |
> | --- | --- |
> | 1 | 2 |
```

## prints {"mode":"beautify","dialect":"gfm","visit":{"types":["TableCell"],"exit":false,"at":[{"type":"TableCell","do":"insert","args":[{"Field":"children"}," a|b"]}]}}: code

```
> | a a\|b | b a\|b |
> | --- | --- |
> | 1 a\|b | 2 a\|b |
```

## prints {"mode":"beautify","dialect":"gfm","visit":{"types":["TableCell"],"exit":false,"at":[{"type":"TableCell","do":"insert","args":[{"Field":"children"}," a|b"]}]}}: visits

```
TableCell[3,4] !insert
TableCell[5,6] !insert
TableCell[19,20] !insert
TableCell[21,22] !insert
```

## prints {"mode":"beautify","dialect":"gfm","visit":{"types":["TableRow"],"exit":false,"at":[{"type":"TableRow","do":"insert","args":[{"Field":"children"},"bad"]}]}}: code

```
> | a | b |
> | --- | --- |
> | 1 | 2 |
```

## prints {"mode":"beautify","dialect":"gfm","visit":{"types":["TableRow"],"exit":false,"at":[{"type":"TableRow","do":"insert","args":[{"Field":"children"},"bad"]}]}}: visits

```
TableRow[2,8] !insert: markdown syntax: replace the table to change its rows or cells
TableRow[18,24] !insert: markdown syntax: replace the table to change its rows or cells
```

## prints {"mode":"copy"}: code

```
> |a|b|
> |-|-|
> |1|2|

```

## parses {"entry":"parseMarkdown","options":{"dialect":"gfm"}}: tree

```
Root[0,24]
  children: Blockquote[0,24]
    children: Table[2,24] value=","
      children[0]: TableRow[2,8]
        children[0]: TableCell[3,4]
          children: Text[3,4] value="a"
        children[1]: TableCell[5,6]
          children: Text[5,6] value="b"
      children[1]: TableRow[18,24]
        children[0]: TableCell[19,20]
          children: Text[19,20] value="1"
        children[1]: TableCell[21,22]
          children: Text[21,22] value="2"
```
