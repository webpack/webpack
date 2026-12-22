## tokenizes: tokens

```
enter:html-flow[0,21] exit:html-flow[0,21] enter:paragraph[21,26] enter:chunk-text[21,25] enter:data[21,25] exit:data[21,25] exit:chunk-text[21,25] exit:paragraph[21,26] end=26
```

## parses: tree

```
Root[0,26]
  children[0]: Html[0,21] value="<textarea>\n</script>\n"
  children[1]: Paragraph[21,26]
    children: Text[21,25] value="body"
```

## prints {"mode":"beautify"}: code

```
<textarea>
</script>

body

```

## prints {"mode":"copy"}: code

```
<textarea>
</script>
body

```
