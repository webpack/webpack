## tokenizes: tokens

```
enter:html-flow[0,137] exit:html-flow[0,137] end=137
```

## parses: tree

```
Root[0,137]
  children: Html[0,137] value="<!--lint disable no-html-->\n<p align=\"center\"><img src=\"logo/vertical.png\" alt=\"labelify\" height=\"150px\"></p>\n<!--lint enable no-html-->\n"
```

## prints {"mode":"beautify"}: code

```
<!--lint disable no-html-->
<p align="center"><img src="logo/vertical.png" alt="labelify" height="150px"></p>
<!--lint enable no-html-->
```
