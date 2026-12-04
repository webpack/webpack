## tokenizes: tokens

```
error[24,24]:eof-in-doctype doctype[0,24|10,14|-1,-1|23,24]! end=24
```

## parses: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,24] name="html" systemId[23,24]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
error[24,24]:eof-in-doctype warning[0,24]:unknown-doctype
```

## prints {"mode":"minify"}: code

```
<!doctype html SYSTEM 's
```

## parses {"fields":["name","textOf:publicId","textOf:systemId"],"check":{"fixture":"doctype"}}: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,24] name="html" systemId[23,24]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses {"fields":["name","textOf:publicId","textOf:systemId"],"check":{"fixture":"doctype"}}: errors

```
error[24,24]:eof-in-doctype warning[0,24]:unknown-doctype
```

## parses {"fields":["name","textOf:publicId","textOf:systemId"],"check":{"fixture":"doctype"}}: fields

```
Document[0,0] name="" textOf:publicId=null textOf:systemId=null
  Doctype[0,24] name="html" textOf:publicId=null textOf:systemId="s"
  Element[0,0] name="html" textOf:publicId=null textOf:systemId=null
    Element[0,0] name="head" textOf:publicId=null textOf:systemId=null
    Element[0,0] name="body" textOf:publicId=null textOf:systemId=null
```

## parses {"fields":["name","textOf:publicId","textOf:systemId"],"check":{"fixture":"doctype"}}: check

```
{"asserted":[{"name":"html","publicId":null,"systemId":"s"}]}
```
