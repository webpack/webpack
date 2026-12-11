## tokenizes: tokens

```
close[0,7|2,6] comment[7,17|11,14|7,11]<!-- end=17
```

## parses: tree

```
Document[0,17]
  childNodes[0]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
  childNodes[1]: Comment[7,17] value="abc"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-end-tag
```

## prints {"mode":"beautify"}: code

```
</html><!--abc-->
```

## prints {"mode":"minify"}: code

```
</html>
```

## prints {"mode":"beautify","fragmentContext":"html"}: code

```
</body><!--abc--></html>
```

## parses {"options":{"fragmentContext":"html","scripting":true}}: tree

```
Document[0,17]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
    childNodes[2]: Comment[7,17] value="abc"
```

## parses {"options":{"fragmentContext":"html","scripting":true}}: errors

```
warning[0,7]:unexpected-end-tag-after-body-innerhtml
```
