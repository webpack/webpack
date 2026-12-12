## tokenizes: tokens

```
enter:html-flow[0,5] exit:html-flow[0,5] enter:line-ending-blank[5,6] exit:line-ending-blank[5,6] enter:paragraph[6,12] enter:chunk-text[6,11] enter:data[6,11] exit:data[6,11] exit:chunk-text[6,11] exit:paragraph[6,12] end=12
```

## parses: tree

```
Root[0,12]
  children: Html[0,12] value="<!--\n\nx\n-->\n"
```

## prints {"mode":"beautify"}: code

```
<!--

x
-->
```

## prints {"mode":"copy"}: code

```
<!--

x
-->

```
