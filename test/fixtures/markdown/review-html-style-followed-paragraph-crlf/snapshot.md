## tokenizes: tokens

```
enter:html-flow[0,20] exit:html-flow[0,20] enter:paragraph[20,26] enter:chunk-text[20,24] enter:data[20,24] exit:data[20,24] exit:chunk-text[20,24] exit:paragraph[20,26] end=26
```

## parses: tree

```
Root[0,26]
  children[0]: Html[0,20] value="<style>\r\n</script>\r\n"
  children[1]: Paragraph[20,26]
    children: Text[20,24] value="body"
```

## prints {"mode":"beautify"}: code

```
<style>\r
</script>

body

```

## prints {"mode":"copy"}: code

```
<style>\r
</script>\r
body\r

```
