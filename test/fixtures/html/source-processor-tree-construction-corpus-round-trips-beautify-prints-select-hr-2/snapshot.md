## tokenizes: tokens

```
open[0,8|1,7] open[8,12|9,11] close[12,21|14,20] end=21
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,21] name="select" name[1,7] content[8,12] startTag[0,8] endTag[12,21]
        childNodes: Element[8,12] name="hr" selfClosing name[9,11] content[12,12] startTag[8,12]
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<select><hr></select>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,21] name="select" name[1,7] content[8,12] startTag[0,8] endTag[12,21]
        childNodes: Element[8,12] name="hr" selfClosing name[9,11] content[12,12] startTag[8,12]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```
