## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,18|16,17] warning[19,20]:invalid-first-character-of-tag-name warning[46,47]:missing-semicolon-after-character-reference text[18,46] close[46,50|48,49] end=50
```

## parses: tree

```
Document[0,50]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,50] name="p" name[16,17] content[18,46] startTag[15,18] endTag[46,50]
        childNodes: Text[18,46] value="<%= a %> <%= b %> &"
```

## parses: errors

```
warning[19,20]:invalid-first-character-of-tag-name warning[46,47]:missing-semicolon-after-character-reference
```

## prints {"mode":"beautify"}: code

```
<!doctype html><p><%= a %> &lt;%= b %&gt; &amp;</p>
```

## prints {"mode":"minify"}: code

```
<!doctype html><p><%= a %> &lt;%= b %&gt; &amp;
```

## prints {"mode":"copy"}: code

```
<!doctype html><p><%= a %> &lt;%= b %&gt; &amp</p>
```
