## tokenizes: tokens

```
enter:html-flow[0,21] exit:html-flow[0,21] enter:line-ending-blank[21,22] exit:line-ending-blank[21,22] enter:html-flow[22,31] exit:html-flow[22,31] enter:line-ending-blank[31,32] exit:line-ending-blank[31,32] enter:html-flow[32,38] exit:html-flow[32,38] enter:line-ending-blank[38,39] exit:line-ending-blank[38,39] enter:paragraph[39,44] enter:chunk-text[39,43] enter:html-text[39,43] exit:html-text[39,43] exit:chunk-text[39,43] exit:paragraph[39,44] enter:line-ending-blank[44,45] exit:line-ending-blank[44,45] enter:html-flow[45,59] exit:html-flow[45,59] enter:line-ending-blank[59,60] exit:line-ending-blank[59,60] enter:html-flow[60,67] exit:html-flow[60,67] enter:line-ending-blank[67,68] exit:line-ending-blank[67,68] enter:html-flow[68,72] exit:html-flow[68,72] end=72
```

## parses: tree

```
Root[0,72]
  children[0]: Html[0,21] value="<script>\na\n</script>\n"
  children[1]: Html[22,31] value="<!--b-->\n"
  children[2]: Html[32,38] value="<?c?>\n"
  children[3]: Paragraph[39,44]
    children: Html[39,43] value="<!d>"
  children[4]: Html[45,59] value="<![CDATA[e]]>\n"
  children[5]: Html[60,67] value="<div\nf\n"
  children[6]: Html[68,72] value="<g>\n"
```

## prints {"mode":"beautify"}: code

```
<script>
a
</script>

<!--b-->

<?c?>

<!d>

<![CDATA[e]]>

<div
f

<g>

```
