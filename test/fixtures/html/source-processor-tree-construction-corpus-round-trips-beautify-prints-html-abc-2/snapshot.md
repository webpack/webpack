## tokenizes: tokens

```
close[0,7|2,6] comment[7,17|11,14|7,11]<!-- close[17,24|19,23] end=24
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
    childNodes[2]: Comment[7,17] value="abc"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-end-tag
```

## prints {"mode":"minify"}: code

```
</body></html>
```

## parses {"options":{"fragmentContext":"html","scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
    childNodes[2]: Comment[7,17] value="abc"
```

## parses {"options":{"fragmentContext":"html","scripting":true}}: errors

```
warning[17,24]:unexpected-end-tag-after-body-innerhtml
```
