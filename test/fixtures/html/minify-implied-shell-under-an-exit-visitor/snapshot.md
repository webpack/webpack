## tokenizes: tokens

```
open[0,6|1,5] open[6,13|7,12] text[13,14] open[14,20|15,19] open[20,23|21,22] end=23
```

## parses: tree

```
Document[0,23]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,6] name="link" selfClosing name[1,5] content[6,6] startTag[0,6]
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[13,14] value="\n"
      childNodes[1]: Element[14,20] name="base" selfClosing name[15,19] content[20,20] startTag[14,20]
      childNodes[2]: Element[20,23] name="p" name[21,22] content[23,23] startTag[20,23]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[6,13]:unexpected-start-tag-ignored
```

## prints {"mode":"beautify"}: code

```
<link /><body>
<base /><p></p></body>
```

## prints {"mode":"minify"}: code

```
<link><body>
<base><p></body>
```

## prints {"mode":"minify","visit":{"types":["Element"]}}: code

```
<link><body>
<base><p></body>
```

## prints {"mode":"minify","visit":{"types":["Element"]}}: visits

```
Element[0,0]
Element[0,0]
Element[0,6]
/Element
/Element
Element[0,0]
Element[14,20]
/Element
Element[20,23]
/Element
/Element
/Element
```

## prints {"mode":"copy"}: code

```
<link><tfoot>
<base><p>
```
