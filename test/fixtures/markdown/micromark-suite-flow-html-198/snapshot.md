## tokenizes: tokens

```
enter:html-flow[0,9] exit:html-flow[0,9] enter:line-ending-blank[9,12] exit:line-ending-blank[9,12] enter:line-ending-blank[12,15] exit:line-ending-blank[12,15] enter:html-flow[15,24] exit:html-flow[15,24] end=24
```

## parses: tree

```
Root[0,24]
  children: Html[0,24] value="<script>\n  \n  \n</script>"
```

## prints {"mode":"beautify"}: code

```
<script>
  
  
</script>
```
