## tokenizes: tokens

```
attr[3,4|6,7|5,6|7,8]" open[0,9|1,2] comment[9,17|13,14|9,13]<!-- end=17
```

## parses: tree

```
Document[0,17]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,17] name="p" name[1,2] content[9,17] startTag[0,9]
        attributes: Attribute[3,8] name="a" value="1" name[3,4] value[6,7]
        childNodes: Comment[9,17] value="c"
```

## parses: errors

```
warning[0,9]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p a="1"><!--c--></p>
```

## prints {"mode":"minify"}: code

```
<p a=1>
```

## prints {"mode":"copy"}: code

```
<p a="1"><!--c-->
```
