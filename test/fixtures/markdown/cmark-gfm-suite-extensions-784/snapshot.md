## tokenizes: tokens

```
enter:paragraph[0,36] enter:chunk-text[0,35] enter:data[0,5] exit:data[0,5] enter:data[5,9] exit:data[5,9] enter:html-text[9,17] exit:html-text[9,17] enter:data[17,25] exit:data[17,25] enter:html-text[25,34] exit:html-text[25,34] enter:data[34,35] exit:data[34,35] exit:chunk-text[0,35] exit:paragraph[0,36] enter:line-ending-blank[36,37] exit:line-ending-blank[36,37] enter:paragraph[37,75] enter:chunk-text[37,74] enter:data[37,41] exit:data[37,41] enter:html-text[41,49] exit:html-text[41,49] enter:data[49,57] exit:data[49,57] enter:html-text[57,66] exit:html-text[57,66] enter:data[66,74] exit:data[66,74] exit:chunk-text[37,74] exit:paragraph[37,75] end=75
```

## parses: tree

```
Root[0,75]
  children[0]: Paragraph[0,36]
    children[0]: Text[0,5] value="Hello"
    children[1]: LinkReference[5,35] name="^\"><script>alert(1)</script>" value="^\"><script>alert(1)</script>"
      children[0]: Text[6,9] value="^\">"
      children[1]: Html[9,17] value="<script>"
      children[2]: Text[17,25] value="alert(1)"
      children[3]: Html[25,34] value="</script>"
  children[1]: Definition[37,75] name="^\"><script>alert(1)</script>" value="^\"><script>alert(1)</script>" url[69,74]
```

## prints {"mode":"beautify"}: code

```
Hello[^"><script>alert(1)</script>]

[^"><script>alert(1)</script>]: pwned

```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
Hello[^"><script>alert(1)</script>]

[^"><script>alert(1)</script>]: pwned
```
