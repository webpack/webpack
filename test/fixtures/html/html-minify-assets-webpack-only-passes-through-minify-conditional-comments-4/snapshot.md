## tokenizes: tokens

```
attr[8,11|13,17|12,13|17,18]" open[0,19|1,7] close[19,28|21,27] attr[34,37|39,49|38,39|49,50]" attr[52,56|58,63|57,58|63,64]" open[28,65|29,33] end=65
```

## parses: tree

```
Document[0,65]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,28] name="script" name[1,7] content[19,19] startTag[0,19] endTag[19,28]
        attributes: Attribute[8,18] name="src" value="h.js" name[8,11] value[13,17]
      childNodes[1]: Element[28,65] name="link" selfClosing name[29,33] content[65,65] startTag[28,65]
        attributes[0]: Attribute[34,50] name="rel" value="stylesheet" name[34,37] value[39,49]
        attributes[1]: Attribute[52,64] name="href" value="a.css" name[52,56] value[58,63]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,19]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script src="h.js"></script><link rel="stylesheet" href="a.css" />
```

## prints {"mode":"minify"}: code

```
<script src=h.js></script><link rel=stylesheet href=a.css>
```

## prints {"mode":"copy"}: code

```
<script src="h.js"></script><link rel="stylesheet"  href="a.css">
```
