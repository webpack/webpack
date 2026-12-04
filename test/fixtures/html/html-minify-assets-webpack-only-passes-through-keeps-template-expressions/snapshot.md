## tokenizes: tokens

```
open[0,5|1,4] warning[6,7]:invalid-first-character-of-tag-name text[5,18] close[18,24|20,23] end=24
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,24] name="div" name[1,4] content[5,18] startTag[0,5] endTag[18,24]
        childNodes: Text[5,18] value="<%= a && b %>"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[6,7]:invalid-first-character-of-tag-name
```

## prints {"mode":"minify"}: code

```
<div><%= a && b %></div>
```

## prints {"print":"htmlMinify"}: code

```
<div><%= a && b %></div>
```
