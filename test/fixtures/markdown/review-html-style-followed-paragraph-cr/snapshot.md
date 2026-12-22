## tokenizes: tokens

```
enter:html-flow[0,18] exit:html-flow[0,18] enter:paragraph[18,23] enter:chunk-text[18,22] enter:data[18,22] exit:data[18,22] exit:chunk-text[18,22] exit:paragraph[18,23] end=23
```

## parses: tree

```
Root[0,23]
  children[0]: Html[0,18] value="<style>\r</script>\r"
  children[1]: Paragraph[18,23]
    children: Text[18,22] value="body"
```

## prints {"mode":"beautify"}: code

```
<style>\r</script>

body

```

## prints {"mode":"copy"}: code

```
<style>\r</script>\rbody\r
```
