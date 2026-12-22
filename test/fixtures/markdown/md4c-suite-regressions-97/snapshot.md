## tokenizes: tokens

```
enter:paragraph[0,6] enter:chunk-text[0,5] enter:data[0,1] exit:data[0,1] enter:data[1,5] exit:data[1,5] exit:chunk-text[0,5] exit:paragraph[0,6] enter:line-ending-blank[6,7] exit:line-ending-blank[6,7] enter:paragraph[7,52] enter:chunk-text[7,51] enter:data[7,20] exit:data[7,20] enter:data[20,35] exit:data[20,35] enter:data[35,40] exit:data[35,40] enter:data[40,51] exit:data[40,51] exit:chunk-text[7,51] exit:paragraph[7,52] end=52
```

## parses: tree

```
Root[0,52]
  children[0]: Paragraph[0,6]
    children: Text[0,5] value="x[^b]"
  children[1]: Definition[7,20] name="^a" value="^a" url[13,19]
  children[2]: Paragraph[20,52]
    children[0]: Text[20,39] value="[^b]: beta see [^c]"
    children[1]: Text[39,40] value="\n"
    children[2]: Text[40,51] value="[^c]: gamma"
```

## prints {"mode":"beautify"}: code

```
x[^b]

[^a]: unused

[^b]: beta see [^c]
[^c]: gamma
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
x[^b]

[^a]: unused

[^b]: beta see [^c]

[^c]: gamma
```

## prints {"mode":"copy"}: code

```
x[^b]

[^a]: unused
[^b]: beta see [^c]
[^c]: gamma

```
