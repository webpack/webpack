## tokenizes: tokens

```
enter:html-flow[0,15] exit:html-flow[0,15] enter:line-ending-blank[15,16] exit:line-ending-blank[15,16] enter:html-flow[16,31] exit:html-flow[16,31] enter:line-ending-blank[31,32] exit:line-ending-blank[31,32] enter:html-flow[32,47] exit:html-flow[32,47] enter:line-ending-blank[47,48] exit:line-ending-blank[47,48] enter:html-flow[48,63] exit:html-flow[48,63] enter:line-ending-blank[63,64] exit:line-ending-blank[63,64] enter:html-flow[64,79] exit:html-flow[64,79] enter:line-ending-blank[79,80] exit:line-ending-blank[79,80] enter:html-flow[80,95] exit:html-flow[80,95] end=95
```

## parses: tree

```
Root[0,95]
  children[0]: Html[0,15] value="<h1>lorem</h1>\n"
  children[1]: Html[16,31] value="<h2>lorem</h2>\n"
  children[2]: Html[32,47] value="<h3>lorem</h3>\n"
  children[3]: Html[48,63] value="<h4>lorem</h4>\n"
  children[4]: Html[64,79] value="<h5>lorem</h5>\n"
  children[5]: Html[80,95] value="<h6>lorem</h6>\n"
```

## prints {"mode":"beautify"}: code

```
<h1>lorem</h1>

<h2>lorem</h2>

<h3>lorem</h3>

<h4>lorem</h4>

<h5>lorem</h5>

<h6>lorem</h6>

```
