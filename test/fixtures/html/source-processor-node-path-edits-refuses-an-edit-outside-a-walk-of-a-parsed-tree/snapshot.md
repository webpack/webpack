## tokenizes: tokens

```
open[0,3|1,2] text[3,4] end=4
```

## parses: tree

```
Document[0,4]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,4] name="p" name[1,2] content[3,4] startTag[0,3]
        childNodes: Text[3,4] value="x"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p>x</p>
```

## prints {"mode":"minify"}: code

```
<p>x
```

## prints {"mode":"copy"}: code

```
<p>x
```

## prints {"visit":{"types":["Document"],"exit":false,"at":[{"type":"Document","do":"insert","args":[{"Field":"childNodes"},"<!--a-->"]}]}}: visits

```
Document[0,4] !insert: html syntax: path.insert() edits only a tree a SourceProcessor run walks, once it is parsed
```
