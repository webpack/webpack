## tokenizes: tokens

```
attr[3,8|10,44|9,10|44,45]" open[0,46|1,2] text[46,47] end=47
```

## parses: tree

```
Document[0,47]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,47] name="p" name[1,2] content[46,47] startTag[0,46]
        attributes: Attribute[3,45] name="style" value="content:'\\'';color:red" name[3,8] value[10,44]
        childNodes: Text[46,47] value="x"
```

## parses: errors

```
warning[0,46]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p style="content:&#39;\&#39;&#39;;color:red">x</p>
```

## prints {"mode":"minify"}: code

```
<p style="content:'\'';color:red">x
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"builtin","options":{"environment":{"browsers":["chrome 100"]}}}}: code

```
<p style="content:'\'';color:red">x
```

## prints {"mode":"copy"}: code

```
<p style="content:&#39;\&#39;&#39;;color:red">x
```
