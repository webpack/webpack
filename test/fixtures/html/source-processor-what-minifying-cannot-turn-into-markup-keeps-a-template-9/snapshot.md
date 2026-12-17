## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] attr[18,23|25,48|24,25|48,49]" open[15,50|16,17] open[50,53|51,52] text[53,54] close[54,58|56,57] text[58,59] end=59
```

## parses: tree

```
Document[0,59]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[15,50] name="b" name[16,17] content[50,50] startTag[15,50]
        attributes: Attribute[18,49] name="title" value="<%= c %> <%= d %>" name[18,23] value[25,48]
      childNodes[1]: Element[50,59] name="p" name[51,52] content[53,59] startTag[50,53]
        childNodes[0]: Element[0,58] name="b"
          attributes: Attribute[-1,-1] name="title" value="<%= c %> <%= d %>"
          childNodes: Text[53,54] value="a"
        childNodes[1]: Text[58,59] value="b"
```

## parses: errors

```
warning[54,58]:adoption-agency-1.3
```

## prints {"mode":"beautify"}: code

```
<!doctype html><b title="<%= c %> &lt;%= d %&gt;"></b><p
  ><b title="<%= c %> &lt;%= d %&gt;">a</b>b</p
>
```

## prints {"mode":"minify"}: code

```
<!doctype html><b title="<%= c %> &lt;%= d %&gt;"></b><p><b title="<%= c %> &lt;%= d %&gt;">a</b>b
```

## prints {"mode":"copy"}: code

```
<!doctype html><b title="<%= c %> &lt;%= d %&gt;"><p>a</b>b
```
