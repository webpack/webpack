## tokenizes: tokens

```
comment[0,8|4,5|0,4]<!-- end=8
```

## parses: tree

```
Document[0,8]
  childNodes[0]: Comment[0,8] value="a"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[8,8]:expected-doctype-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!--a-->
```

## prints {"mode":"beautify","visit":{"types":["Comment"],"fields":["source"],"exit":false,"at":[{"type":"Comment","do":"setValue","args":["b-->"]}]}}: visits

```
Comment[0,8] source="<!--a-->" !setValue: html syntax: "b-->" cannot stand in a comment
```
