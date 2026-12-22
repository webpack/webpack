## tokenizes: tokens

```
enter:html-flow[0,28] exit:html-flow[0,28] enter:html-flow[28,137] exit:html-flow[28,137] end=137
```

## parses: tree

```
Root[0,137]
  children[0]: Html[0,28] value="<!--lint disable no-html-->\n"
  children[1]: Html[28,137] value="<p align=\"center\"><img src=\"logo/vertical.png\" alt=\"labelify\" height=\"150px\"></p>\n<!--lint enable no-html-->\n"
```

## prints {"mode":"beautify"}: code

```
<!--lint disable no-html-->

<p align="center"><img src="logo/vertical.png" alt="labelify" height="150px"></p>
<!--lint enable no-html-->

```

## prints {"mode":"copy"}: code

```
<!--lint disable no-html-->
<p align="center"><img src="logo/vertical.png" alt="labelify" height="150px"></p>
<!--lint enable no-html-->

```
