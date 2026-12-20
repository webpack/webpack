## tokenizes: tokens

```
open[0,3|1,2] warning[4,5]:invalid-first-character-of-tag-name text[3,15] close[15,19|17,18] end=19
```

## parses: tree

```
Document[0,19]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,19] name="p" name[1,2] content[3,15] startTag[0,3] endTag[15,19]
        childNodes: Text[3,15] value="<%=   x   %>"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[4,5]:invalid-first-character-of-tag-name
```

## prints {"mode":"beautify"}: code

```
<p><%=   x   %></p>
```

## prints {"mode":"minify"}: code

```
<p><%=   x   %>
```

## prints {"mode":"minify","collapseWhitespace":true}: code

```
<p><%=   x   %>
```
