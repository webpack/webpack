## tokenizes: tokens

```
doctype[0,63|10,14|23,61|-1,-1] open[63,66|64,65] open[66,73|67,72] end=73
```

## parses: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,63] name="html" publicId[23,61]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[63,73] name="p" name[64,65] content[66,73] startTag[63,66]
        childNodes: Element[66,73] name="table" name[67,72] content[73,73] startTag[66,73]
```

## parses: errors

```
warning[0,63]:unknown-doctype warning[73,73]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<!doctype html PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"><p><table></table>
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"><p><table></table></p>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,63] name="html" publicId[23,61]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[63,73] name="p" name[64,65] content[66,73] startTag[63,66]
        childNodes: Element[66,73] name="table" name[67,72] content[73,73] startTag[66,73]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,63]:unknown-doctype warning[73,73]:expected-closing-tag-but-got-eof
```
