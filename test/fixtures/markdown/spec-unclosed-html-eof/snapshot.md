## tokenizes: tokens

```
enter:html-flow[0,31] exit:html-flow[0,31] end=31
```

## parses: tree

```
Root[0,31]
  children: Html[0,31] value="<style\n  type=\"text/css\">\n\nfoo\n"
```

## prints {"mode":"beautify"}: code

```
<style
  type="text/css">

foo

```
