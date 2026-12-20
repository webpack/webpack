## tokenizes: tokens

```
open[0,10|1,9] attr[17,20|21,22] open[10,23|11,16] close[23,34|25,33] close[34,41|36,40] text[41,42] end=42
```

## parses: tree

```
Document[0,42]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,23] name="frameset" name[1,9] content[10,23] startTag[0,10]
      childNodes: Element[10,23] name="frame" selfClosing name[11,16] content[23,23] startTag[10,23]
        attributes: Attribute[17,22] name="src" value="a" name[17,20] value[21,22]
    childNodes[2]: Text[41,42] value="\n"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<frameset><frame src="a"></frameset>
</html>
```

## prints {"mode":"minify"}: code

```
<frameset><frame src=a></frameset></html>
```

## prints {"mode":"minify","removeImpliedTags":"all"}: code

```
<frameset><frame src=a></frameset>
```

## prints {"mode":"copy"}: code

```
<frameset><frame src=a></frameset></html>

```
