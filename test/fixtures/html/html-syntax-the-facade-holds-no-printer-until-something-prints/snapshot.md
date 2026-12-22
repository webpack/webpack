## tokenizes: tokens

```
open[0,3|1,2] text[3,4] close[4,8|6,7] end=8
```

## parses: tree

```
Document[0,8]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,8] name="p" name[1,2] content[3,4] startTag[0,3] endTag[4,8]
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

## prints {"visit":{"fixture":"rootOnly"}}: visits

```
enter
exit
```

## prints {"mode":"beautify","visit":{"types":["Element"],"fields":["source"],"at":[{"type":"Element","on":"exit","name":"p","do":"replace","with":"<div>y</div>"}]}}: code

```
<div>y</div>
```

## prints {"mode":"beautify","visit":{"types":["Element"],"fields":["source"],"at":[{"type":"Element","on":"exit","name":"p","do":"replace","with":"<div>y</div>"}]}}: visits

```
Element[0,0] source=""
Element[0,0] source=""
/Element
Element[0,0] source=""
Element[0,8] source="<p>x</p>"
/Element !replace
Element[8,20] source="<div>y</div>"
/Element
/Element
/Element
```

## prints {"mode":"minify","transforms":{"comments":true},"visit":{"types":["Element"],"fields":["source"],"exit":false,"at":[{"type":"Element","name":"html","do":"insert","args":["before","<!--a--><!DOCTYPE html>"]}]}}: code

```
<!--a--><!doctype html><p>x
```

## prints {"mode":"minify","transforms":{"comments":true},"visit":{"types":["Element"],"fields":["source"],"exit":false,"at":[{"type":"Element","name":"html","do":"insert","args":["before","<!--a--><!DOCTYPE html>"]}]}}: visits

```
Element[0,0] source="" !insert
Element[0,0] source=""
Element[0,0] source=""
Element[0,8] source="<p>x</p>"
```

## prints {"mode":"minify","xml":false,"visit":{"types":["Document"],"fields":["source"],"exit":false,"at":[{"type":"Document","do":"insert","args":[{"Field":"childNodes"},"<p>y"]}]}}: code

```
<p>x
```

## prints {"mode":"minify","xml":false,"visit":{"types":["Document"],"fields":["source"],"exit":false,"at":[{"type":"Document","do":"insert","args":[{"Field":"childNodes"},"<p>y"]}]}}: visits

```
Document[0,8] source="<p>x</p>" !insert: html syntax: "<p>y" does not read as a Document's childNodes, which hold comments, one doctype and one <html>
```

## prints {"mode":"minify","xml":false,"visit":{"types":["Document"],"fields":["source"],"at":[{"type":"Document","on":"exit","do":"insert","args":[{"Field":"childNodes"},"<!--c-->"]}]}}: code

```
<p>x
```

## prints {"mode":"minify","xml":false,"visit":{"types":["Document"],"fields":["source"],"at":[{"type":"Document","on":"exit","do":"insert","args":[{"Field":"childNodes"},"<!--c-->"]}]}}: visits

```
Document[0,8] source="<p>x</p>"
/Document !insert: html syntax: the walk printed the <html> already, as if nothing followed it; insert after it from its own visitors
```

## prints {"mode":"beautify","visit":{"types":["Element"],"fields":["source"],"exit":false,"at":[{"type":"Element","name":"p","do":"insert","args":[{"Field":"attributes"},"a=1><b"]}]}}: visits

```
Element[0,0] source=""
Element[0,0] source=""
Element[0,0] source=""
Element[0,8] source="<p>x</p>" !insert: html syntax: "a=1><b" does not read as attributes
```

## prints {"mode":"beautify","visit":{"types":["Element"],"fields":["source"],"exit":false,"at":[{"type":"Element","name":"p","do":"setFlag","args":[{"Flag":"svg"},true]}]}}: visits

```
Element[0,0] source=""
Element[0,0] source=""
Element[0,0] source=""
Element[0,8] source="<p>x</p>" !setFlag: html syntax: an Element's flags follow from its name and where it stands, so it cannot be set; rename or replace the element instead
```

## prints {"mode":"beautify","visit":{"types":["Element"],"fields":["source"],"exit":false,"at":[{"type":"Element","name":"p","do":"setValue","args":["x"]}]}}: visits

```
Element[0,0] source=""
Element[0,0] source=""
Element[0,0] source=""
Element[0,8] source="<p>x</p>" !setValue: html syntax: an Element has no value
```

## prints {"mode":"beautify","visit":{"types":["Element"],"fields":["source"],"exit":false,"at":[{"type":"Element","do":"setText","args":[{"Part":"publicId"},"x"]}]}}: visits

```
Element[0,0] source="" !setText: html syntax: an Element has no text part 6
Element[0,0] source="" !setText: html syntax: an Element has no text part 6
Element[0,0] source="" !setText: html syntax: an Element has no text part 6
Element[0,8] source="<p>x</p>" !setText: html syntax: an Element has no text part 6
```

## prints {"mode":"beautify","visit":{"types":["Element"],"fields":["source"],"exit":false,"at":[{"type":"Element","do":"setName","args":[1]}]}}: visits

```
Element[0,0] source="" !setName: html syntax: a name is text
Element[0,0] source="" !setName: html syntax: a name is text
Element[0,0] source="" !setName: html syntax: a name is text
Element[0,8] source="<p>x</p>" !setName: html syntax: a name is text
```

## prints {"mode":"beautify","visit":{"types":["Text"],"fields":["source"],"exit":false,"at":[{"type":"Text","do":"setValue","args":[1]}]}}: visits

```
Text[3,4] source="x" !setValue: html syntax: a value is text
```

## prints {"mode":"beautify","visit":{"types":["Text"],"fields":["source"],"exit":false,"at":[{"type":"Text","do":"setName","args":["x"]}]}}: visits

```
Text[3,4] source="x" !setName: html syntax: a Text has no name
```

## prints {"mode":"beautify","visit":{"types":["Text"],"fields":["source"],"exit":false,"at":[{"type":"Text","do":"insert","args":[{"Field":"attributes"},"a=1"]}]}}: visits

```
Text[3,4] source="x" !insert: html syntax: a Text has no field attributes
```
