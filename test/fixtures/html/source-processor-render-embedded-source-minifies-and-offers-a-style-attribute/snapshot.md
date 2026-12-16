## tokenizes: tokens

```
attr[3,8|10,46|9,10|46,47]" open[0,48|1,2] text[48,49] close[49,53|51,52] end=53
```

## parses: tree

```
Document[0,53]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,53] name="p" name[1,2] content[48,49] startTag[0,48] endTag[49,53]
        attributes: Attribute[3,47] name="style" value="content: \"x\" ; color : red" name[3,8] value[10,46]
        childNodes: Text[48,49] value="y"
```

## parses: errors

```
warning[0,48]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p style="content: &quot;x&quot; ; color : red">y</p>
```

## prints {"mode":"minify"}: code

```
<p style='content: "x" ; color : red'>y
```

## prints {"mode":"minify","renderEmbeddedSource":"as-written"}: code

```
<p style='content: "x" ; color : red'>y
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<p style='content: "x" ; color : red'>y
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
css/block-contents:"content: \"x\" ; color : red"
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<p style='content:"x";color:red'>y
```

## prints {"mode":"copy"}: code

```
<p style="content: &quot;x&quot; ; color : red">y</p>
```
