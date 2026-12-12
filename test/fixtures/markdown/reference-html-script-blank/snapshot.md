## tokenizes: tokens

```
enter:html-flow[0,9] exit:html-flow[0,9] enter:line-ending-blank[9,10] exit:line-ending-blank[9,10] enter:paragraph[10,22] enter:chunk-text[10,21] enter:data[10,21] exit:data[10,21] exit:chunk-text[10,21] exit:paragraph[10,22] end=22
```

## parses: tree

```
Root[0,22]
  children: Html[0,22] value="<script>\n\nx\n</script>\n"
```

## prints {"mode":"beautify"}: code

```
<script>

x
</script>
```

## prints {"mode":"copy"}: code

```
<script>

x
</script>

```
