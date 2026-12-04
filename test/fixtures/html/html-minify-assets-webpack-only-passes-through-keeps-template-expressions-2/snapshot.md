## tokenizes: tokens

```
open[0,5|1,4] warning[6,7]:invalid-first-character-of-tag-name warning[26,27]:invalid-first-character-of-tag-name text[5,32] close[32,38|34,37] end=38
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,38] name="div" name[1,4] content[5,32] startTag[0,5] endTag[32,38]
        childNodes: Text[5,32] value="<% if (a && b) { %>x<% } %>"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[6,7]:invalid-first-character-of-tag-name warning[26,27]:invalid-first-character-of-tag-name
```

## prints {"mode":"minify"}: code

```
<div><% if (a && b) { %>x<% } %></div>
```

## prints {"print":"htmlMinify"}: code

```
<div><% if (a && b) { %>x<% } %></div>
```
