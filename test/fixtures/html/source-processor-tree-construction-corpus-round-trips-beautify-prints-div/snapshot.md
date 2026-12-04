## tokenizes: tokens

```
open[0,5|1,4] open[5,14|6,13] open[14,19|15,18] close[19,25|21,24] close[25,35|27,34] close[35,41|37,40] end=41
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,41] name="div" name[1,4] content[5,35] startTag[0,5] endTag[35,41]
        childNodes: Element[5,35] name="sarcasm" name[6,13] content[14,25] startTag[5,14] endTag[25,35]
          childNodes: Element[14,25] name="div" name[15,18] content[19,19] startTag[14,19] endTag[19,25]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<div><sarcasm><div></div></sarcasm></div>
```

## prints {"mode":"beautify"}: code

```
<div><sarcasm><div></div></sarcasm></div>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,41] name="div" name[1,4] content[5,35] startTag[0,5] endTag[35,41]
        childNodes: Element[5,35] name="sarcasm" name[6,13] content[14,25] startTag[5,14] endTag[25,35]
          childNodes: Element[14,25] name="div" name[15,18] content[19,19] startTag[14,19] endTag[19,25]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```
