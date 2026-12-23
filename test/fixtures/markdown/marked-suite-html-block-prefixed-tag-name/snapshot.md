## tokenizes: tokens

```
enter:html-flow[0,43] exit:html-flow[0,43] enter:line-ending-blank[43,44] exit:line-ending-blank[43,44] enter:html-flow[44,85] exit:html-flow[44,85] enter:line-ending-blank[85,86] exit:line-ending-blank[85,86] enter:html-flow[86,129] exit:html-flow[86,129] enter:line-ending-blank[129,130] exit:line-ending-blank[129,130] enter:html-flow[130,149] exit:html-flow[130,149] end=149
```

## parses: tree

```
Root[0,149]
  children[0]: Html[0,43] value="<preview-card>\n*stays raw*\n</preview-card>\n"
  children[1]: Html[44,85] value="<style-guide>\n*stays raw*\n</style-guide>\n"
  children[2]: Html[86,129] value="<ScriptEditor>\n*stays raw*\n</ScriptEditor>\n"
  children[3]: Html[130,149] value="</pre>\n*stays raw*\n"
```

## prints {"mode":"beautify"}: code

```
<preview-card>
*stays raw*
</preview-card>

<style-guide>
*stays raw*
</style-guide>

<ScriptEditor>
*stays raw*
</ScriptEditor>

</pre>
*stays raw*

```
