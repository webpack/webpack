## tokenizes: tokens

```
text[0,2] open[2,8|3,7] text[8,10] open[10,16|11,15] text[16,18] close[18,25|20,24] text[25,27] open[27,33|28,32] text[33,52] close[52,59|54,58] text[59,60] close[60,67|62,66] end=67
```

## parses: tree

```
Document[0,67]
  childNodes: Element[2,67] name="html" name[3,7] content[8,60] startTag[2,8] endTag[60,67]
    childNodes[0]: Element[10,18] name="head" name[11,15] content[16,18] startTag[10,16]
      childNodes: Text[16,18] value="  "
    childNodes[1]: Text[25,27] value="  "
    childNodes[2]: Element[27,67] name="body" name[28,32] content[33,67] startTag[27,33]
      childNodes: Text[33,60] value=" a & b < c  "
```

## parses: errors

```
warning[2,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<html>  <head>  </head>  <body> a &amp; b &lt; c </body> </html>
```

## prints {"mode":"minify"}: code

```
<head></head><body> a & b < c  </body></html>
```

## parses {"options":{"skip":{"text":true}}}: tree

```
Document[0,67]
  childNodes: Element[2,67] name="html" name[3,7] content[8,60] startTag[2,8] endTag[60,67]
    childNodes[0]: Element[10,18] name="head" name[11,15] content[16,18] startTag[10,16]
    childNodes[1]: Element[27,67] name="body" name[28,32] content[33,67] startTag[27,33]
```

## parses {"options":{"skip":{"text":true,"comments":true}}}: tree

```
Document[0,67]
  childNodes: Element[2,67] name="html" name[3,7] content[8,60] startTag[2,8] endTag[60,67]
    childNodes[0]: Element[10,18] name="head" name[11,15] content[16,18] startTag[10,16]
    childNodes[1]: Element[27,67] name="body" name[28,32] content[33,67] startTag[27,33]
```

## parses {"options":{"skip":{"text":true,"doctype":true}}}: tree

```
Document[0,67]
  childNodes: Element[2,67] name="html" name[3,7] content[8,60] startTag[2,8] endTag[60,67]
    childNodes[0]: Element[10,18] name="head" name[11,15] content[16,18] startTag[10,16]
    childNodes[1]: Element[27,67] name="body" name[28,32] content[33,67] startTag[27,33]
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}}}: tree

```
Document[0,67]
  childNodes: Element[2,67] name="html" name[3,7] content[8,60] startTag[2,8] endTag[60,67]
    childNodes[0]: Element[10,18] name="head" name[11,15] content[16,18] startTag[10,16]
    childNodes[1]: Element[27,67] name="body" name[28,32] content[33,67] startTag[27,33]
```

## prints {"mode":"copy"}: code

```
  <html>  <head>  </head>  <body> a &amp; b &#60; c </body> </html>
```
