## tokenizes: tokens

```
enter:html-flow[0,12] exit:html-flow[0,12] enter:line-ending-blank[12,13] exit:line-ending-blank[12,13] enter:html-flow[13,31] exit:html-flow[13,31] enter:line-ending-blank[31,32] exit:line-ending-blank[31,32] enter:html-flow[32,52] exit:html-flow[32,52] enter:line-ending-blank[52,53] exit:line-ending-blank[52,53] enter:html-flow[53,74] exit:html-flow[53,74] enter:line-ending-blank[74,75] exit:line-ending-blank[74,75] enter:html-flow[75,88] exit:html-flow[75,88] enter:line-ending-blank[88,89] exit:line-ending-blank[88,89] enter:html-flow[89,101] exit:html-flow[89,101] enter:line-ending-blank[101,102] exit:line-ending-blank[101,102] enter:html-flow[102,114] exit:html-flow[102,114] enter:line-ending-blank[114,115] exit:line-ending-blank[114,115] enter:paragraph[115,120] enter:chunk-text[115,119] enter:data[115,119] exit:data[115,119] exit:chunk-text[115,119] exit:paragraph[115,120] end=120
```

## parses: tree

```
Root[0,120]
  children[0]: Html[0,12] value="<span>\t\n*a*\n"
  children[1]: Html[13,31] value="<a href=\"x\">\t\n*b*\n"
  children[2]: Html[32,52] value="<div\tclass=\"a\">\n*c*\n"
  children[3]: Html[53,74] value="<div\tclass=\"a\"\t>\n*d*\n"
  children[4]: Html[75,88] value="<div\tfoo\n*e*\n"
  children[5]: Html[89,101] value="</div>\t\n*f*\n"
  children[6]: Html[102,114] value="</div\t>\n*g*\n"
  children[7]: Paragraph[115,120]
    children: Text[115,119] value="para"
```

## prints {"mode":"beautify"}: code

```
<span>	
*a*

<a href="x">	
*b*

<div	class="a">
*c*

<div	class="a"	>
*d*

<div	foo
*e*

</div>	
*f*

</div	>
*g*

para

```
