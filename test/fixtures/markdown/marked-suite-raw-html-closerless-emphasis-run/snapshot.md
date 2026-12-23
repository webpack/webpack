## tokenizes: tokens

```
enter:paragraph[0,35] enter:chunk-text[0,34] enter:data[0,4] exit:data[0,4] enter:html-text[4,12] exit:html-text[4,12] enter:data[12,25] exit:data[12,25] enter:html-text[25,34] exit:html-text[25,34] exit:chunk-text[0,34] exit:paragraph[0,35] enter:line-ending-blank[35,36] exit:line-ending-blank[35,36] enter:paragraph[36,65] enter:chunk-text[36,64] enter:data[36,40] exit:data[36,40] enter:html-text[40,46] exit:html-text[40,46] enter:data[46,57] exit:data[46,57] enter:html-text[57,64] exit:html-text[57,64] exit:chunk-text[36,64] exit:paragraph[36,65] enter:line-ending-blank[65,66] exit:line-ending-blank[65,66] enter:paragraph[66,93] enter:chunk-text[66,92] enter:data[66,70] exit:data[66,70] enter:html-text[70,75] exit:html-text[70,75] enter:data[75,86] exit:data[75,86] enter:html-text[86,92] exit:html-text[86,92] exit:chunk-text[66,92] exit:paragraph[66,93] enter:line-ending-blank[93,94] exit:line-ending-blank[93,94] enter:paragraph[94,122] enter:chunk-text[94,121] enter:data[94,98] exit:data[94,98] enter:html-text[98,103] exit:html-text[98,103] enter:data[103,115] exit:data[103,115] enter:html-text[115,121] exit:html-text[115,121] exit:chunk-text[94,121] exit:paragraph[94,122] end=122
```

## parses: tree

```
Root[0,122]
  children[0]: Paragraph[0,35]
    children[0]: Text[0,4] value="Run "
    children[1]: Html[4,12] value="<script>"
    children[2]: Text[12,25] value="a_b = \"1\" > 2"
    children[3]: Html[25,34] value="</script>"
  children[1]: Paragraph[36,65]
    children[0]: Text[36,40] value="Run "
    children[1]: Html[40,46] value="<code>"
    children[2]: Text[46,57] value="a_b '1' > x"
    children[3]: Html[57,64] value="</code>"
  children[2]: Paragraph[66,93]
    children[0]: Text[66,70] value="Run "
    children[1]: Html[70,75] value="<kbd>"
    children[2]: Text[75,86] value="a*b \"1\" > x"
    children[3]: Html[86,92] value="</kbd>"
  children[3]: Paragraph[94,122]
    children[0]: Text[94,98] value="Run "
    children[1]: Html[98,103] value="<pre>"
    children[2]: Text[103,115] value="a~~b \"1\" > x"
    children[3]: Html[115,121] value="</pre>"
```

## prints {"mode":"beautify"}: code

```
Run <script>a_b = "1" > 2</script>

Run <code>a_b '1' > x</code>

Run <kbd>a*b "1" > x</kbd>

Run <pre>a~~b "1" > x</pre>

```
