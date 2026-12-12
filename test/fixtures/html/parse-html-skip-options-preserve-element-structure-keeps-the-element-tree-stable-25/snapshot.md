## tokenizes: tokens

```
open[0,5|1,4] text[5,11] close[11,17|13,16] end=17
```

## parses: tree

```
Document[0,17]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,17] name="pre" name[1,4] content[5,11] startTag[0,5] endTag[11,17]
        childNodes: Text[5,11] value="keep"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<pre>keep</pre>
```

## parses {"options":{"skip":{"text":true}}}: tree

```
Document[0,17]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,17] name="pre" name[1,4] content[5,11] startTag[0,5] endTag[11,17]
```

## parses {"options":{"skip":{"text":true,"comments":true}}}: tree

```
Document[0,17]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,17] name="pre" name[1,4] content[5,11] startTag[0,5] endTag[11,17]
```

## parses {"options":{"skip":{"text":true,"doctype":true}}}: tree

```
Document[0,17]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,17] name="pre" name[1,4] content[5,11] startTag[0,5] endTag[11,17]
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}}}: tree

```
Document[0,17]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,17] name="pre" name[1,4] content[5,11] startTag[0,5] endTag[11,17]
```

## prints {"mode":"copy"}: code

```
"<pre>\r\nkeep</pre>"
```
