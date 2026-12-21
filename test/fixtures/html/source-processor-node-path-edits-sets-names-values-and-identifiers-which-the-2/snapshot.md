## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,18|16,17] text[18,19] end=19
```

## parses: tree

```
Document[0,19]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,19] name="p" name[16,17] content[18,19] startTag[15,18]
        childNodes: Text[18,19] value="x"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><p>x</p>
```

## prints {"mode":"minify"}: code

```
<!doctype html><p>x
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><p>x
```

## prints {"mode":"minify","transforms":{"comments":true},"visit":{"types":["Document","Element","Doctype"],"fields":["source"],"exit":false,"at":[{"type":"Document","do":"insert","args":[{"Field":"childNodes"},"<!--d-->"]},{"type":"Doctype","do":"insert","args":["after","<!--a-->"]},{"type":"Element","name":"html","do":"insert","args":["before","<!--b-->"]},{"type":"Element","name":"html","do":"insert","args":["after","<!--c-->"]}]}}: code

```
<!doctype html><!--a--><!--b--><p>x</html><!--c--><!--d-->
```

## prints {"mode":"minify","transforms":{"comments":true},"visit":{"types":["Document","Element","Doctype"],"fields":["source"],"exit":false,"at":[{"type":"Document","do":"insert","args":[{"Field":"childNodes"},"<!--d-->"]},{"type":"Doctype","do":"insert","args":["after","<!--a-->"]},{"type":"Element","name":"html","do":"insert","args":["before","<!--b-->"]},{"type":"Element","name":"html","do":"insert","args":["after","<!--c-->"]}]}}: visits

```
Document[0,19] source="<!DOCTYPE html><p>x" !insert
Doctype[0,15] source="<!DOCTYPE html>" !insert
Element[0,0] source="" !insert !insert
Element[0,0] source=""
Element[0,0] source=""
Element[15,19] source="<p>x"
```

## prints {"mode":"minify","xml":false,"visit":{"types":["Document"],"fields":["source"],"exit":false,"at":[{"type":"Document","do":"insert","args":[{"Field":"childNodes"},"<!DOCTYPE html>"]}]}}: code

```
<!doctype html><p>x
```

## prints {"mode":"minify","xml":false,"visit":{"types":["Document"],"fields":["source"],"exit":false,"at":[{"type":"Document","do":"insert","args":[{"Field":"childNodes"},"<!DOCTYPE html>"]}]}}: visits

```
Document[0,19] source="<!DOCTYPE html><p>x" !insert: html syntax: a Document holds one doctype, before its element
```

## prints {"mode":"beautify","visit":{"types":["Doctype"],"fields":["source"],"exit":false,"at":[{"type":"Doctype","do":"setName","args":["a b"]}]}}: visits

```
Doctype[0,15] source="<!DOCTYPE html>" !setName: html syntax: "a b" is no doctype name
```

## prints {"mode":"beautify","visit":{"types":["Doctype"],"fields":["source"],"exit":false,"at":[{"type":"Doctype","do":"setText","args":[{"Part":"publicId"},"a>"]}]}}: visits

```
Doctype[0,15] source="<!DOCTYPE html>" !setText: html syntax: "a>" cannot stand in a doctype
```

## prints {"mode":"beautify","visit":{"types":["Doctype"],"fields":["source"],"exit":false,"at":[{"type":"Doctype","do":"setText","args":[{"Part":"publicId"},1]}]}}: visits

```
Doctype[0,15] source="<!DOCTYPE html>" !setText: html syntax: an identifier is text
```

## prints {"mode":"beautify","visit":{"types":["Element","Doctype"],"fields":["source"],"exit":false,"at":[{"type":"Element","name":"p","do":"insert","args":[{"Field":"childNodes"},{"node":"ancestor:2 childNodes"}]}]}}: visits

```
Doctype[0,15] source="<!DOCTYPE html>"
Element[0,0] source=""
Element[0,0] source=""
Element[0,0] source=""
Element[15,19] source="<p>x" !insert: html syntax: an Element's childNodes hold no Doctype
```

## prints {"mode":"beautify","visit":{"types":["Text","Doctype"],"fields":["source"],"exit":false,"at":[{"type":"Text","do":"insert","args":["after",{"node":"self"},{"node":"ancestor:3 childNodes"}]}]}}: visits

```
Doctype[0,15] source="<!DOCTYPE html>"
Text[18,19] source="x" !insert: html syntax: a Document's childNodes hold no Text
```

## prints {"mode":"beautify","visit":{"types":["Doctype"],"exit":false,"fields":["textOf:publicId"],"at":[{"type":"Doctype","do":"setText","args":[{"Part":"publicId"},"-//W3C//DTD"]}]}}: code

```
<!DOCTYPE html PUBLIC "-//W3C//DTD"><p>x</p>
```

## prints {"mode":"beautify","visit":{"types":["Doctype"],"exit":false,"fields":["textOf:publicId"],"at":[{"type":"Doctype","do":"setText","args":[{"Part":"publicId"},"-//W3C//DTD"]}]}}: visits

```
Doctype[0,15] textOf:publicId=null !setText
```

## prints {"mode":"minify","visit":{"types":["Doctype"],"exit":false,"fields":["textOf:publicId"],"at":[{"type":"Doctype","do":"setText","args":[{"Part":"publicId"},"-//W3C//DTD"]}]}}: code

```
<!doctype html PUBLIC "-//W3C//DTD"><p>x
```

## prints {"mode":"minify","visit":{"types":["Doctype"],"exit":false,"fields":["textOf:publicId"],"at":[{"type":"Doctype","do":"setText","args":[{"Part":"publicId"},"-//W3C//DTD"]}]}}: visits

```
Doctype[0,15] textOf:publicId=null !setText
```

## prints {"mode":"minify","visit":{"types":["Doctype"],"exit":false,"fields":["textOf:systemId"],"at":[{"type":"Doctype","do":"setName","args":["HTML"]},{"type":"Doctype","do":"setText","args":[{"Part":"systemId"},"about:legacy-compat"]},{"type":"Doctype","do":"setText","args":[{"Part":"publicId"},"a\"b"]}]}}: code

```
<!doctype html PUBLIC 'a"b' "about:legacy-compat"><p>x
```

## prints {"mode":"minify","visit":{"types":["Doctype"],"exit":false,"fields":["textOf:systemId"],"at":[{"type":"Doctype","do":"setName","args":["HTML"]},{"type":"Doctype","do":"setText","args":[{"Part":"systemId"},"about:legacy-compat"]},{"type":"Doctype","do":"setText","args":[{"Part":"publicId"},"a\"b"]}]}}: visits

```
Doctype[0,15] textOf:systemId=null !setName !setText !setText
```

## prints {"mode":"minify","visit":{"types":["Doctype"],"exit":false,"at":[{"type":"Doctype","do":"setText","args":[{"Part":"systemId"},"s"]}]}}: code

```
<!doctype html SYSTEM "s"><p>x
```

## prints {"mode":"minify","visit":{"types":["Doctype"],"exit":false,"at":[{"type":"Doctype","do":"setText","args":[{"Part":"systemId"},"s"]}]}}: visits

```
Doctype[0,15] !setText
```
