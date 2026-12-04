## tokenizes: tokens

```
doctype[0,59|10,14|23,57|-1,-1] open[59,62|60,61] open[62,69|63,68] end=69
```

## parses: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,59] name="html" publicId[23,57]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[59,69] name="p" name[60,61] content[62,69] startTag[59,62]
        childNodes: Element[62,69] name="table" name[63,68] content[69,69] startTag[62,69]
```

## parses: errors

```
warning[0,59]:unknown-doctype warning[69,69]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<!doctype html PUBLIC "-//W3C//DTD HTML 4.01 Frameset//EN"><p><table></table>
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.01 Frameset//EN"><p><table></table></p>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,59] name="html" publicId[23,57]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[59,69] name="p" name[60,61] content[62,69] startTag[59,62]
        childNodes: Element[62,69] name="table" name[63,68] content[69,69] startTag[62,69]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,59]:unknown-doctype warning[69,69]:expected-closing-tag-but-got-eof
```
