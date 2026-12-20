## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,18|16,17] warning[19,20]:invalid-first-character-of-tag-name text[18,41] close[41,45|43,44] attr[48,53|55,78|54,55|78,79]" open[45,80|46,47] text[80,81] close[81,85|83,84] end=85
```

## parses: tree

```
Document[0,85]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[15,45] name="p" name[16,17] content[18,41] startTag[15,18] endTag[41,45]
        childNodes: Text[18,41] value="<%= a %> <%= b %>"
      childNodes[1]: Element[45,85] name="a" name[46,47] content[80,81] startTag[45,80] endTag[81,85]
        attributes: Attribute[48,79] name="title" value="<%= c %> <%= d %>" name[48,53] value[55,78]
        childNodes: Text[80,81] value="x"
```

## parses: errors

```
warning[19,20]:invalid-first-character-of-tag-name
```

## prints {"mode":"beautify"}: code

```
<!doctype html><p><%= a %> &lt;%= b %&gt;</p><a title="<%= c %> &lt;%= d %&gt;"
  >x</a
>
```

## prints {"mode":"minify"}: code

```
<!doctype html><p><%= a %> &lt;%= b %&gt;</p><a title="<%= c %> &lt;%= d %&gt;">x</a>
```

## prints {"mode":"copy"}: code

```
<!doctype html><p><%= a %> &lt;%= b %&gt;</p><a title="<%= c %> &lt;%= d %&gt;">x</a>
```
