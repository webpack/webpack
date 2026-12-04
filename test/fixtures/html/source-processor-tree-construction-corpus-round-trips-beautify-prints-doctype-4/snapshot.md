## tokenizes: tokens

```
doctype[0,29|10,14|23,27|-1,-1] open[29,32|30,31] open[32,39|33,38] end=39
```

## parses: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,29] name="html" publicId[23,27]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[29,39] name="p" name[30,31] content[32,39] startTag[29,32]
        childNodes: Element[32,39] name="table" name[33,38] content[39,39] startTag[32,39]
```

## parses: errors

```
warning[0,29]:unknown-doctype warning[39,39]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<!doctype html PUBLIC "html"><p><table></table>
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html PUBLIC "html"><p><table></table></p>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,29] name="html" publicId[23,27]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[29,39] name="p" name[30,31] content[32,39] startTag[29,32]
        childNodes: Element[32,39] name="table" name[33,38] content[39,39] startTag[32,39]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,29]:unknown-doctype warning[39,39]:expected-closing-tag-but-got-eof
```
