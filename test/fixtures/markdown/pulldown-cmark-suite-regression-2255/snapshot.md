## tokenizes: tokens

```
enter:line-ending-blank[0,1] exit:line-ending-blank[0,1] enter:html-flow[1,8] exit:html-flow[1,8] end=8
```

## parses: tree

```
Root[0,8]
  children: Html[1,8] value=" <foo>\n"
```

## prints {"mode":"beautify"}: code

```
 <foo>

```

## prints {"mode":"copy"}: code

```

 <foo>

```
