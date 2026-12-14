## tokenizes: tokens

```
enter:html-flow[0,23] exit:html-flow[0,23] end=23
```

## parses: tree

```
Root[0,23]
  children[0]: Html[0,18] value="<style>\n</script>\n"
  children[1]: Paragraph[18,23]
    children: Text[18,22] value="body"
```

## prints {"mode":"beautify"}: code

```
<style>
</script>

body

```

## prints {"mode":"copy"}: code

```
<style>
</script>
body

```
