## tokenizes: tokens

```
enter:html-flow[0,35] exit:html-flow[0,35] enter:line-ending-blank[35,36] exit:line-ending-blank[35,36] enter:html-flow[36,93] exit:html-flow[36,93] enter:line-ending-blank[93,94] exit:line-ending-blank[93,94] enter:html-flow[94,130] exit:html-flow[94,130] enter:line-ending-blank[130,131] exit:line-ending-blank[130,131] enter:block-quote[131,172] enter:block-quote-prefix[131,133] exit:block-quote-prefix[131,133] enter:chunk-text[133,148] enter:data[133,148] exit:data[133,148] exit:chunk-text[133,148] enter:block-quote-prefix[149,151] exit:block-quote-prefix[149,151] enter:chunk-text[151,162] enter:data[151,162] exit:data[151,162] exit:chunk-text[151,162] enter:block-quote-prefix[163,165] exit:block-quote-prefix[163,165] enter:chunk-text[165,171] enter:data[165,171] exit:data[165,171] exit:chunk-text[165,171] exit:block-quote[131,172] end=172
```

## parses: tree

```
Root[0,172]
  children[0]: Html[0,35] value="<div\tclass=\"x\">\n*stays raw*\n</div>\n"
  children[1]: Html[36,93] value="<TABLE\tclass=\"x\"><tr><td>\n*stays raw*\n</td></tr></TABLE>\n"
  children[2]: Html[94,130] value="<div\t\nclass=\"x\">\n*stays raw*\n</div>\n"
  children[3]: Blockquote[131,172]
    children: Html[133,172] value="<div\tclass=\"x\">\n*stays raw*\n</div>\n"
```

## prints {"mode":"beautify"}: code

```
<div	class="x">
*stays raw*
</div>

<TABLE	class="x"><tr><td>
*stays raw*
</td></tr></TABLE>

<div	
class="x">
*stays raw*
</div>

> <div	class="x">
> *stays raw*
> </div>

```
