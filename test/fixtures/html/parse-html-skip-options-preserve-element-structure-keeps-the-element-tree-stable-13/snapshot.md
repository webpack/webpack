## tokenizes: tokens

```
open[0,5|1,4] text[5,10] close[10,16|12,15] open[16,26|17,25] text[26,28] close[28,39|30,38] end=39
```

## parses: tree

```
Document[0,39]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,16] name="pre" name[1,4] content[5,10] startTag[0,5] endTag[10,16]
        childNodes: Text[5,10] value="keep"
      childNodes[1]: Element[16,39] name="textarea" name[17,25] content[26,28] startTag[16,26] endTag[28,39]
        childNodes: Text[26,28] value="x"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<pre>
keep</pre><textarea>
x</textarea>
```

## parses {"options":{"skip":{"text":true}}}: tree

```
Document[0,39]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,16] name="pre" name[1,4] content[5,10] startTag[0,5] endTag[10,16]
      childNodes[1]: Element[16,39] name="textarea" name[17,25] content[26,28] startTag[16,26] endTag[28,39]
```

## parses {"options":{"skip":{"text":true,"comments":true}}}: tree

```
Document[0,39]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,16] name="pre" name[1,4] content[5,10] startTag[0,5] endTag[10,16]
      childNodes[1]: Element[16,39] name="textarea" name[17,25] content[26,28] startTag[16,26] endTag[28,39]
```

## parses {"options":{"skip":{"text":true,"doctype":true}}}: tree

```
Document[0,39]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,16] name="pre" name[1,4] content[5,10] startTag[0,5] endTag[10,16]
      childNodes[1]: Element[16,39] name="textarea" name[17,25] content[26,28] startTag[16,26] endTag[28,39]
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}}}: tree

```
Document[0,39]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,16] name="pre" name[1,4] content[5,10] startTag[0,5] endTag[10,16]
      childNodes[1]: Element[16,39] name="textarea" name[17,25] content[26,28] startTag[16,26] endTag[28,39]
```

## prints {"mode":"minify"}: code

```
<pre>keep</pre><textarea>x</textarea>
```
