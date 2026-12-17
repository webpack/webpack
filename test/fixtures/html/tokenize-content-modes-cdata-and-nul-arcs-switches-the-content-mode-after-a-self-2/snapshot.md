## tokenizes: tokens

```
open[0,8|1,6|6,7]/ text[8,11] end=11
```

## parses: tree

```
Document[0,11]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,11] name="title" name[1,6] content[8,11] startTag[0,8]
        childNodes: Text[8,11] value="<b>"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[0,8]:non-void-html-element-start-tag-with-trailing-solidus warning[11,11]:expected-named-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<title /><b></title>
```

## prints {"mode":"minify"}: code

```
<title><b></title>
```

## parses {"entry":"tokenize","options":{"vetoesContentMode":true},"visit":true}: tokens

```
open[0,8|1,6|6,7]/ open[8,11|9,10] end=11
```

## parses {"entry":"tokenize","options":{"vetoesContentMode":true},"visit":true}: callbacks

```
vetoesContentMode(title)=true
```

## prints {"mode":"copy"}: code

```
<title/><b>
```
