## tokenizes: tokens

```
attr[3,7|9,42|8,9|42,43]' open[0,44|1,2] text[44,45] close[45,49|47,48] end=49
```

## parses: tree

```
Document[0,49]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,49] name="a" name[1,2] content[44,45] startTag[0,44] endTag[45,49]
        attributes: Attribute[3,43] name="href" value="data:application/json,{ \"a\" : 1 }" name[3,7] value[9,42]
        childNodes: Text[44,45] value="x"
```

## parses: errors

```
warning[0,44]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<a href='data:application/json,{ "a" : 1 }'>x</a>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<a href='data:application/json,{"a":1}'>x</a>
```
