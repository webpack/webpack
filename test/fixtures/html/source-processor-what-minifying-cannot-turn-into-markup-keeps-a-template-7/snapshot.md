## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,18|16,17] warning[19,20]:invalid-first-character-of-tag-name warning[43,44]:invalid-first-character-of-tag-name text[18,43] close[43,47|45,46] end=47
```

## parses: tree

```
Document[0,47]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,47] name="p" name[16,17] content[18,43] startTag[15,18] endTag[43,47]
        childNodes: Text[18,43] value="<%= a %> <%= b %> <"
```

## parses: errors

```
warning[19,20]:invalid-first-character-of-tag-name warning[43,44]:invalid-first-character-of-tag-name
```

## prints {"mode":"beautify"}: code

```
<!doctype html><p><%= a %> &lt;%= b %&gt; &lt;</p>
```

## prints {"mode":"minify"}: code

```
<!doctype html><p><%= a %> &lt;%= b %&gt; &lt;
```

## prints {"mode":"copy"}: code

```
<!doctype html><p><%= a %> &lt;%= b %&gt; <</p>
```
