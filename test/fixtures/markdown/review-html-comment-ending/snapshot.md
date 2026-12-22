## tokenizes: tokens

```
enter:html-flow[0,30] exit:html-flow[0,30] enter:atx-heading[30,40] enter:atx-heading-sequence[30,31] exit:atx-heading-sequence[30,31] enter:atx-heading-text[32,39] enter:chunk-text[32,39] enter:data[32,39] exit:data[32,39] exit:chunk-text[32,39] exit:atx-heading-text[32,39] exit:atx-heading[30,40] end=40
```

## parses: tree

```
Root[0,40]
  children[0]: Html[0,30] value="<!--\n--!>\n# still comment\n-->\n"
  children[1]: Heading[30,40] value=1
    children: Text[32,39] value="heading"
```

## prints {"mode":"beautify"}: code

```
<!--
--!>
# still comment
-->

# heading

```

## prints {"mode":"copy"}: code

```
<!--
--!>
# still comment
-->
# heading

```
