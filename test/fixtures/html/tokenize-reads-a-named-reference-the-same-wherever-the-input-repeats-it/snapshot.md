## tokenizes: tokens

```
warning[19,20]:unknown-named-character-reference warning[25,26]:unknown-named-character-reference warning[31,32]:unknown-named-character-reference warning[35,36]:missing-semicolon-after-character-reference text[0,41] warning[54,55]:unknown-named-character-reference attr[44,45|47,63|46,47|63,64]" open[41,65|42,43] end=65
```

## parses: tree

```
Document[0,65]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,41] value="<<≤<&lx;&nope;&nope;< &"
      childNodes[1]: Element[41,65] name="a" name[42,43] content[65,65] startTag[41,65]
        attributes: Attribute[44,64] name="b" value="<&lx;&lt=&ltx" name[44,45] value[47,63]
```

## parses: errors

```
warning[19,20]:unknown-named-character-reference warning[25,26]:unknown-named-character-reference warning[31,32]:unknown-named-character-reference warning[35,36]:missing-semicolon-after-character-reference warning[0,41]:expected-doctype-but-got-chars warning[54,55]:unknown-named-character-reference warning[65,65]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
&lt;&lt;≤&lt;&amp;lx;&amp;nope;&amp;nope;&lt; &amp;<a b="&lt;&lx;&lt=&ltx"></a>
```

## prints {"mode":"minify"}: code

```
<<≤<&lx;&nope;&nope;< &<a b="<&lx;&lt=&ltx"></a>
```

## prints {"mode":"copy"}: code

```
&lt;&lt;&le;&lt;&lx;&nope;&nope;&lt &amp;<a b="&lt;&lx;&lt=&ltx">
```
