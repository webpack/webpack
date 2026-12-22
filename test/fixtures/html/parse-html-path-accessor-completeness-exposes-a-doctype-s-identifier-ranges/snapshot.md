## tokenizes: tokens

```
doctype[0,30|10,14|23,24|27,28] open[30,33|31,32] text[33,34] end=34
```

## parses: tree

```
Document[0,34]
  childNodes[0]: Doctype[0,30] name="html" publicId[23,24] systemId[27,28]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[30,34] name="p" name[31,32] content[33,34] startTag[30,33]
        childNodes: Text[33,34] value="x"
```

## parses: errors

```
warning[0,30]:unknown-doctype
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html PUBLIC "p" "s"><p>x</p>
```

## prints {"mode":"minify"}: code

```
<!doctype html PUBLIC "p" "s"><p>x
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html PUBLIC "p" "s"><p>x
```

## prints {"visit":{"types":["Doctype"],"exit":false,"fields":["rangeOf:publicId","rangeOf:systemId","rangeOf:content"]}}: visits

```
Doctype[0,30] rangeOf:publicId=[23,24] rangeOf:systemId=[27,28] rangeOf:content=null
```
