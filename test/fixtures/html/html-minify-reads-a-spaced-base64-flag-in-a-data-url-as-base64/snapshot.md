## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] attr[23,26|28,73|27,28|73,74]" open[15,75|16,22] close[75,84|77,83] end=84
```

## parses: tree

```
Document[0,84]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,84] name="iframe" name[16,22] content[75,75] startTag[15,75] endTag[75,84]
        attributes: Attribute[23,74] name="src" value="data:text/html; base64,<!-- x -->PGI+aGk8L2I+" name[23,26] value[28,73]
```

## prints {"mode":"beautify"}: code

```
<!doctype html><iframe
  src="data:text/html; base64,<!-- x -->PGI+aGk8L2I+"
></iframe>
```

## prints {"mode":"minify"}: code

```
<!doctype html><iframe src="data:text/html; base64,<!-- x -->PGI+aGk8L2I+"></iframe>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><iframe src="data:text/html; base64,<!-- x -->PGI+aGk8L2I+"></iframe>
```

## prints {"print":"htmlMinify","minimizer":{"asset":"a.html"}}: code

```
<!doctype html><iframe src="data:text/html; base64,<!-- x -->PGI+aGk8L2I+"></iframe>
```
