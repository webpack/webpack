## tokenizes: tokens

```
enter:line-ending-blank[0,1] exit:line-ending-blank[0,1] enter:line-ending-blank[1,2] exit:line-ending-blank[1,2] enter:code-fenced[2,317] enter:code-fenced-fence[2,9] enter:code-fenced-fence-sequence[2,5] exit:code-fenced-fence-sequence[2,5] enter:code-fenced-fence-info[5,8] exit:code-fenced-fence-info[5,8] exit:code-fenced-fence[2,9] enter:code-fenced-value[9,313] exit:code-fenced-value[9,313] enter:code-fenced-fence[313,317] enter:code-fenced-fence-sequence[313,316] exit:code-fenced-fence-sequence[313,316] exit:code-fenced-fence[313,317] exit:code-fenced[2,317] end=317
```

## parses: tree

```
Root[0,317]
  children: Code[2,317] name="css" value="\n\n@import url(\"gridy.css\")    supports(       display: grid) screen and (max-width: 400px);\n@import url(\"flexy.css\") supports(not (display: grid    ) and           (display: flex)) screen and (max-width: 400px);\n@import url(\n\"whatever.css\") supports((selector(h2 > p)) and    (font-tech(color-COLRv1)));\n" lang[5,8]
```

## prints {"mode":"beautify"}: code

````
```css


@import url("gridy.css")    supports(       display: grid) screen and (max-width: 400px);
@import url("flexy.css") supports(not (display: grid    ) and           (display: flex)) screen and (max-width: 400px);
@import url(
"whatever.css") supports((selector(h2 > p)) and    (font-tech(color-COLRv1)));
```
````

## prints {"mode":"copy"}: code

````


```css


@import url("gridy.css")    supports(       display: grid) screen and (max-width: 400px);
@import url("flexy.css") supports(not (display: grid    ) and           (display: flex)) screen and (max-width: 400px);
@import url(
"whatever.css") supports((selector(h2 > p)) and    (font-tech(color-COLRv1)));
```

````
