## tokenizes: tokens

```
attr[8,11|13,46|12,13|46,47]" open[0,48|1,7] close[48,57|50,56] end=57
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,57] name="iframe" name[1,7] content[48,48] startTag[0,48] endTag[48,57]
        attributes: Attribute[8,47] name="src" value="data:text/html,<p>a<!-- c --></p>" name[8,11] value[13,46]
```

## parses: errors

```
warning[0,48]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<iframe src="data:text/html,<p>a<!-- c --></p>"></iframe>
```

## prints {"print":"htmlMinify"}: code

```
<iframe src="data:text/html,<p>a"></iframe>
```
