## tokenizes: tokens

```
attr[7,8|-1,-1] warning[9,10]:unexpected-solidus-in-tag attr[9,13|14,18] open[0,19|1,6] end=19
```

## parses: tree

```
Document[0,19]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,19] name="input" selfClosing name[1,6] content[19,19] startTag[0,19]
        attributes[0]: Attribute[7,8] name="a" name[7,8]
        attributes[1]: Attribute[9,18] name="type" value="text" name[9,13] value[14,18]
```

## parses: errors

```
warning[9,10]:unexpected-solidus-in-tag warning[0,19]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<input a/type=text>
```

## prints {"mode":"minify","removeRedundantAttributes":"all"}: code

```
<input a>
```
