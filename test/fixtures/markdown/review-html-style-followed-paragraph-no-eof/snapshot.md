## tokenizes: tokens

```
enter:html-flow[0,22] exit:html-flow[0,22] end=22
```

## parses: tree

```
Root[0,22]
  children[0]: Html[0,18] value="<style>\n</script>\n"
  children[1]: Paragraph[18,22]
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
