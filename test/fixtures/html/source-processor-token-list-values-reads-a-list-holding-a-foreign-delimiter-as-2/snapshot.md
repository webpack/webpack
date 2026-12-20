## tokenizes: tokens

```
attr[6,11|13,39|12,13|39,40]" attr[41,45|46,47] open[0,48|1,5] end=48
```

## parses: tree

```
Document[0,48]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,48] name="link" selfClosing name[1,5] content[48,48] startTag[0,48]
        attributes[0]: Attribute[6,40] name="class" value="a {{ if x }} a {{ endif }}" name[6,11] value[13,39]
        attributes[1]: Attribute[41,47] name="href" value="x" name[41,45] value[46,47]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,48]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<link class="a {{ if x }} a {{ endif }}" href="x" />
```

## prints {"mode":"minify"}: code

```
<link class="a {{ if x }} a {{ endif }}" href=x>
```

## prints {"mode":"copy"}: code

```
<link class="a {{ if x }} a {{ endif }}" href=x>
```
