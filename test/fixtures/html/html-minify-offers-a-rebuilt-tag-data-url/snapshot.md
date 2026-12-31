## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,22|16,21] text[22,23] close[23,31|25,30] attr[34,38|40,84|39,40|84,85]" open[31,86|32,33] text[86,89] open[89,92|90,91] text[92,95] close[95,99|97,98] text[99,100] end=100
```

## parses: tree

```
Document[0,100]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[15,31] name="title" name[16,21] content[22,23] startTag[15,22] endTag[23,31]
        childNodes: Text[22,23] value="t"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[31,86] name="a" name[32,33] content[86,86] startTag[31,86]
        attributes: Attribute[34,85] name="href" value="data:text/css,a%20%7B%20color%3A%20red%20%7D" name[34,38] value[40,84]
        childNodes: Text[86,89] value="one"
      childNodes[1]: Element[89,100] name="p" name[90,91] content[92,100] startTag[89,92]
        childNodes[0]: Element[0,99] name="a"
          attributes: Attribute[-1,-1] name="href" value="data:text/css,a%20%7B%20color%3A%20red%20%7D"
          childNodes: Text[92,95] value="two"
        childNodes[1]: Text[99,100] value="\n"
```

## parses: errors

```
warning[95,99]:adoption-agency-1.3
```

## prints {"mode":"beautify"}: code

```
<!doctype html><title>t</title><a
  href="data:text/css,a%20%7B%20color%3A%20red%20%7D"
  >one</a
><p><a href="data:text/css,a%20%7B%20color%3A%20red%20%7D">two</a>
</p>
```

## prints {"mode":"minify"}: code

```
<!doctype html><title>t</title><a href=data:text/css,a%20%7B%20color%3A%20red%20%7D>one</a><p><a href=data:text/css,a%20%7B%20color%3A%20red%20%7D>two</a>

```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<!doctype html><title>t</title><a href=data:text/css,a{color:red}>one</a><p><a href=data:text/css,a{color:red}>two</a>

```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"css/block-contents":"color:red","javascript/event-handler":"a()","css":"a{}"}}}: code

```
<!doctype html><title>t</title><a href=data:text/css,a{}>one</a><p><a href=data:text/css,a{}>two</a>

```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<!doctype html><title>t</title><a href=data:text/css,a%20%7B%20color%3A%20red%20%7D>one</a><p><a href=data:text/css,a%20%7B%20color%3A%20red%20%7D>two</a>

```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
css:"a { color: red }" css:"a { color: red }"
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin","normalizeAttributeQuotes":false}: code

```
<!doctype html><title>t</title><a href=data:text/css,a{color:red}>one</a><p><a href=data:text/css,a{color:red}>two</a>

```

## prints {"mode":"copy"}: code

```
<!doctype html><title>t</title><a href="data:text/css,a%20%7B%20color%3A%20red%20%7D">one<p>two</a>

```
