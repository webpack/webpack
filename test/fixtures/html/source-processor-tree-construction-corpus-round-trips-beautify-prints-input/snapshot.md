## tokenizes: tokens

```
open[0,7|1,6] open[7,15|8,14] end=15
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,7] name="input" selfClosing name[1,6] content[7,7] startTag[0,7]
      childNodes[1]: Element[7,15] name="option" name[8,14] content[15,15] startTag[7,15]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<input><option>
```

## prints {"mode":"beautify","fragmentContext":"select"}: code

```
<option></option>
```

## parses {"options":{"fragmentContext":"select","scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes: Element[7,15] name="option" name[8,14] content[15,15] startTag[7,15]
```

## parses {"options":{"fragmentContext":"select","scripting":true}}: errors

```
warning[0,7]:unexpected-input-in-select
```

## parses {"options":{"fragmentContext":"select"},"check":{"fixture":"fragmentTree"}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes: Element[7,15] name="option" name[8,14] content[15,15] startTag[7,15]
```

## parses {"options":{"fragmentContext":"select"},"check":{"fixture":"fragmentTree"}}: errors

```
warning[0,7]:unexpected-input-in-select
```

## parses {"options":{"fragmentContext":"select"},"check":{"fixture":"fragmentTree"}}: check

```
{"asserted":["childNodes: Element[7,15] name=\"option\" name[8,14] content[15,15] startTag[7,15]"]}
```
