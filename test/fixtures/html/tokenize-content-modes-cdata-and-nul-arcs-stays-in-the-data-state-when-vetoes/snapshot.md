## tokenizes: tokens

```
open[0,7|1,6] text[7,14] close[14,22|16,21] end=22
```

## parses: tree

```
Document[0,22]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,22] name="title" name[1,6] content[7,14] startTag[0,7] endTag[14,22]
        childNodes: Text[7,14] value="<b></b>"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<TITLE><b></b></TITLE>
```

## prints {"mode":"minify"}: code

```
<title><b></b></title>
```

## parses {"entry":"tokenize","options":{"vetoesContentMode":true},"visit":true}: tokens

```
open[0,7|1,6] open[7,10|8,9] close[10,14|12,13] close[14,22|16,21] end=22
```

## parses {"entry":"tokenize","options":{"vetoesContentMode":true},"visit":true}: callbacks

```
vetoesContentMode(title)=true
```
