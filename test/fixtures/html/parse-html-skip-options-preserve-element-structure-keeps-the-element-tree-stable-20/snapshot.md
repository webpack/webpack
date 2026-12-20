## tokenizes: tokens

```
open[0,8|1,7] open[8,11|9,10] text[11,12] close[12,21|14,20] text[21,22] end=22
```

## parses: tree

```
Document[0,22]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,21] name="button" name[1,7] content[8,12] startTag[0,8] endTag[12,21]
        childNodes: Element[8,12] name="p" name[9,10] content[11,12] startTag[8,11]
          childNodes: Text[11,12] value="x"
      childNodes[1]: Text[21,22] value="y"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<button><p>x</p></button>y
```

## prints {"mode":"minify"}: code

```
<button><p>x</button>y
```

## parses {"options":{"skip":{"text":true}}}: tree

```
Document[0,22]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,21] name="button" name[1,7] content[8,12] startTag[0,8] endTag[12,21]
        childNodes: Element[8,12] name="p" name[9,10] content[11,12] startTag[8,11]
```

## parses {"options":{"skip":{"text":true,"comments":true}}}: tree

```
Document[0,22]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,21] name="button" name[1,7] content[8,12] startTag[0,8] endTag[12,21]
        childNodes: Element[8,12] name="p" name[9,10] content[11,12] startTag[8,11]
```

## parses {"options":{"skip":{"text":true,"doctype":true}}}: tree

```
Document[0,22]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,21] name="button" name[1,7] content[8,12] startTag[0,8] endTag[12,21]
        childNodes: Element[8,12] name="p" name[9,10] content[11,12] startTag[8,11]
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}}}: tree

```
Document[0,22]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,21] name="button" name[1,7] content[8,12] startTag[0,8] endTag[12,21]
        childNodes: Element[8,12] name="p" name[9,10] content[11,12] startTag[8,11]
```

## prints {"mode":"copy"}: code

```
<button><p>x</button>y
```
