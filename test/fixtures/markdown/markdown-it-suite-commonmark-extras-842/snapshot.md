## tokenizes: tokens

```
enter:html-flow[0,12] exit:html-flow[0,12] enter:line-ending-blank[12,13] exit:line-ending-blank[12,13] enter:html-flow[13,29] exit:html-flow[13,29] end=29
```

## parses: tree

```
Root[0,29]
  children[0]: Html[0,12] value="<!--\n==\n-->\n"
  children[1]: Html[13,29] value="<pre>\n==\n</pre>\n"
```

## prints {"mode":"beautify"}: code

```
<!--
==
-->

<pre>
==
</pre>

```
