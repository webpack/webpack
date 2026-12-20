## tokenizes: tokens

```
enter:html-flow[0,19] exit:html-flow[0,19] end=19
```

## parses: tree

```
Root[0,19]
  children[0]: Html[0,14] value="<![CDATA[x]]>\n"
  children[1]: Paragraph[14,19]
    children: Text[14,18] value="text"
```

## prints {"mode":"beautify"}: code

```
<![CDATA[x]]>

text

```

## prints {"mode":"copy"}: code

```
<![CDATA[x]]>
text

```
