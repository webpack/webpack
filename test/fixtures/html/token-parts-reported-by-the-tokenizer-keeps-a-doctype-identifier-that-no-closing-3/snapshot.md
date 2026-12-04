## tokenizes: tokens

```
warning[27,28]:abrupt-doctype-system-identifier doctype[0,28|10,14|23,24|27,27]! text[28,29] end=29
```

## parses: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,28] name="html" publicId[23,24] systemId[27,27]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[28,29] value="x"
```

## parses: errors

```
warning[27,28]:abrupt-doctype-system-identifier warning[0,28]:unknown-doctype
```

## prints {"mode":"minify"}: code

```
<!doctype html PUBLIC "p" ">x
```

## parses {"fields":["name","textOf:publicId","textOf:systemId"],"check":{"fixture":"doctype"}}: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,28] name="html" publicId[23,24] systemId[27,27]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[28,29] value="x"
```

## parses {"fields":["name","textOf:publicId","textOf:systemId"],"check":{"fixture":"doctype"}}: errors

```
warning[27,28]:abrupt-doctype-system-identifier warning[0,28]:unknown-doctype
```

## parses {"fields":["name","textOf:publicId","textOf:systemId"],"check":{"fixture":"doctype"}}: fields

```
Document[0,0] name="" textOf:publicId=null textOf:systemId=null
  Doctype[0,28] name="html" textOf:publicId="p" textOf:systemId=""
  Element[0,0] name="html" textOf:publicId=null textOf:systemId=null
    Element[0,0] name="head" textOf:publicId=null textOf:systemId=null
    Element[0,0] name="body" textOf:publicId=null textOf:systemId=null
      Text[28,29] name="" textOf:publicId=null textOf:systemId=null
```

## parses {"fields":["name","textOf:publicId","textOf:systemId"],"check":{"fixture":"doctype"}}: check

```
{"asserted":[{"name":"html","publicId":"p","systemId":""}]}
```
