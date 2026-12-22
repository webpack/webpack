## tokenizes: tokens

```
enter:html-flow[0,18] exit:html-flow[0,18] enter:paragraph[18,22] enter:chunk-text[18,22] enter:data[18,22] exit:data[18,22] exit:chunk-text[18,22] exit:paragraph[18,22] end=22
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
