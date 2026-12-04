## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,20|16,19] open[20,26|21,25] open[26,36|27,35] end=36
```

## parses: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,36] name="div" name[16,19] content[20,36] startTag[15,20]
```

## parses: errors

```
warning[20,26]:unexpected-start-tag warning[26,36]:unexpected-start-tag warning[36,36]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<!doctype html><div></div>
```

## prints {"mode":"beautify"}: code

```
<!doctype html><div></div>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,36] name="div" name[16,19] content[20,36] startTag[15,20]
```

## parses {"options":{"scripting":true}}: errors

```
warning[20,26]:unexpected-start-tag warning[26,36]:unexpected-start-tag warning[36,36]:expected-closing-tag-but-got-eof
```
