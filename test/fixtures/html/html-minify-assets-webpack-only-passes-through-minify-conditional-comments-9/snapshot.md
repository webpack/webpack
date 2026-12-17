## tokenizes: tokens

```
attr[8,11|12,16] open[0,17|1,7] close[17,26|19,25] attr[32,35|36,46] attr[47,51|52,57] open[26,58|27,31] end=58
```

## parses: tree

```
Document[0,58]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,26] name="script" name[1,7] content[17,17] startTag[0,17] endTag[17,26]
        attributes: Attribute[8,16] name="src" value="h.js" name[8,11] value[12,16]
      childNodes[1]: Element[26,58] name="link" selfClosing name[27,31] content[58,58] startTag[26,58]
        attributes[0]: Attribute[32,46] name="rel" value="stylesheet" name[32,35] value[36,46]
        attributes[1]: Attribute[47,57] name="href" value="a.css" name[47,51] value[52,57]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,17]:expected-doctype-but-got-start-tag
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
<script src=h.js></script><link rel=stylesheet href=a.css>
```
