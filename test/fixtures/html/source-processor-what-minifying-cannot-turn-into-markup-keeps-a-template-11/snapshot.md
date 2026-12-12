## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,49] open[49,56|50,55] open[56,60|57,59] open[60,64|61,63] text[64,65] close[65,73|67,72] end=73
```

## parses: tree

```
Document[0,73]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[15,49] value="<%= a %><%= b %>c<%= d %>"
      childNodes[1]: Element[49,73] name="table" name[50,55] content[56,65] startTag[49,56] endTag[65,73]
        childNodes: Element[56,73] name="tbody" name[57,59] content[60,73]
          childNodes: Element[56,73] name="tr" name[57,59] content[60,73] startTag[56,60]
            childNodes: Element[60,73] name="td" name[61,63] content[64,73] startTag[60,64]
              childNodes: Text[64,65] value="x"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>&lt;%= a %&gt;&lt;%= b %&gt;c&lt;%= d %&gt;<table><tr><td>x</td></tr></table>
```

## prints {"mode":"minify"}: code

```
<!doctype html>&lt;%= a %>&lt;%= b %>c&lt;%= d %><table><tr><td>x</table>
```

## prints {"mode":"copy"}: code

```
<!doctype html>&lt;%= a %>&lt;%= b %>c&lt;%= d %><table><tr><td>x</table>
```
