## tokenizes: tokens

```
enter:paragraph[0,123] enter:chunk-text[0,122] enter:data[0,25] exit:data[0,25] enter:data[25,50] exit:data[25,50] enter:code-text[50,62] enter:code-text-sequence[50,52] exit:code-text-sequence[50,52] enter:code-text-data[52,60] exit:code-text-data[52,60] enter:code-text-sequence[60,62] exit:code-text-sequence[60,62] exit:code-text[50,62] enter:data[62,74] exit:data[62,74] enter:data[74,99] exit:data[74,99] enter:data[99,101] exit:data[99,101] enter:data[101,110] exit:data[101,110] enter:data[110,111] exit:data[110,111] enter:data[111,122] exit:data[111,122] exit:chunk-text[0,122] exit:paragraph[0,123] enter:line-ending-blank[123,124] exit:line-ending-blank[123,124] enter:html-flow[124,460] exit:html-flow[124,460] enter:line-ending-blank[460,461] exit:line-ending-blank[460,461] enter:html-flow[461,718] exit:html-flow[461,718] end=718
```

## parses: tree

```
Root[0,718]
  children[0]: Definition[0,25] name="image-reference" value="Image-reference" url[19,24]
  children[1]: Definition[25,74] name="image reference with ``backtick``" value="   Image reference with ``backtick``   " url[68,73]
  children[2]: Definition[74,123] name="image reference with ``backtick `" value="   Image reference with ``backtick `   " url[117,122]
  children[3]: Html[124,460] value="<!-- backtick -->\n- ![   Image alt with ``backtick``   ](a.png)\n- ![   Image alt with ``backtick `   ](a.png)\n- ![   Image reference alt with ``backtick``   ][Image-reference]\n- ![   Image reference alt with ``backtick `   ][Image-reference]\n- ![   Image reference with ``backtick``   ][]\n- ![   Image reference with ``backtick `   ][]\n"
  children[4]: Html[461,718] value="<!-- square brackets -->\n- ![   Image alt with [ square brackets ]   ](a.png)\n- ![   Image alt with [[square brackets]]   ](a.png)\n- ![   Image alt with [ square brackets ]   ][Image-reference]\n- ![   Image alt with [[square brackets]]   ][Image-reference]\n"
```

## prints {"mode":"beautify"}: code

```
[Image-reference]: a.png

[   Image reference with ``backtick``   ]: a.png

[   Image reference with ``backtick `   ]: a.png

<!-- backtick -->
- ![   Image alt with ``backtick``   ](a.png)
- ![   Image alt with ``backtick `   ](a.png)
- ![   Image reference alt with ``backtick``   ][Image-reference]
- ![   Image reference alt with ``backtick `   ][Image-reference]
- ![   Image reference with ``backtick``   ][]
- ![   Image reference with ``backtick `   ][]

<!-- square brackets -->
- ![   Image alt with [ square brackets ]   ](a.png)
- ![   Image alt with [[square brackets]]   ](a.png)
- ![   Image alt with [ square brackets ]   ][Image-reference]
- ![   Image alt with [[square brackets]]   ][Image-reference]
```
