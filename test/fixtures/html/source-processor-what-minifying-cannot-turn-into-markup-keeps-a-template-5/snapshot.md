## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,18|16,17] warning[19,20]:invalid-first-character-of-tag-name text[18,45] close[45,49|47,48] end=49
```

## parses: tree

```
Document[0,49]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,49] name="p" name[16,17] content[18,45] startTag[15,18] endTag[45,49]
        childNodes: Text[18,45] value="<%= a %> <%= b %> &am"
```

## parses: errors

```
warning[19,20]:invalid-first-character-of-tag-name
```

## prints {"mode":"beautify"}: code

```
<!doctype html><p><%= a %> &lt;%= b %&gt; &amp;am</p>
```

## prints {"mode":"minify"}: code

```
<!doctype html><p><%= a %> &lt;%= b %&gt; &amp;am
```

## prints {"mode":"copy"}: code

```
<!doctype html><p><%= a %> &lt;%= b %&gt; &am</p>
```
