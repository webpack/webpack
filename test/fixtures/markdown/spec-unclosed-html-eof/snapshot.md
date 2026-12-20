## tokenizes: tokens

```
enter:html-flow[0,26] exit:html-flow[0,26] enter:line-ending-blank[26,27] exit:line-ending-blank[26,27] enter:paragraph[27,31] enter:chunk-text[27,30] enter:data[27,30] exit:data[27,30] exit:chunk-text[27,30] exit:paragraph[27,31] end=31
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
