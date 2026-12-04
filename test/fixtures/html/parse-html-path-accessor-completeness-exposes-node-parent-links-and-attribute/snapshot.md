## tokenizes: tokens

```
doctype[0,30|10,14|23,24|27,28] attr[35,37|39,40|38,39|40,41]" attr[42,49|-1,-1] open[30,50|31,34] text[50,51] close[51,57|53,56] end=57
```

## parses: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,30] name="html" publicId[23,24] systemId[27,28]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[30,57] name="div" name[31,34] content[50,51] startTag[30,50] endTag[51,57]
        attributes[0]: Attribute[35,41] name="id" value="d" name[35,37] value[39,40]
        attributes[1]: Attribute[42,49] name="checked" name[42,49]
        childNodes: Text[50,51] value="x"
```

## parses: errors

```
warning[0,30]:unknown-doctype
```

## prints {"mode":"minify"}: code

```
<!doctype html PUBLIC "p" "s"><div id=d checked>x</div>
```

## parses {"entry":"SourceProcessor","visit":{"fixture":"links"},"check":{"fixture":"logged"}}: visits

```
doctype:p/s
node:true
parentTag:body
index:0
attrs:2
id:id=d
idName:id
idValue:d
checkedValue:null
firstChildType:4
nextSibling:0
```

## parses {"entry":"SourceProcessor","visit":{"fixture":"links"},"check":{"fixture":"logged"}}: check

```
{"asserted":[["doctype:p/s","node:true","parentTag:body","index:0","attrs:2","id:id=d","idName:id","idValue:d","checkedValue:null","firstChildType:4","nextSibling:0"]]}
```
