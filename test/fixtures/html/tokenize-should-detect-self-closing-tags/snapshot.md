## tokenizes: tokens

```
open[0,5|1,3|3,4]/ attr[10,13|15,16|14,15|16,17]' open[5,19|6,9|17,18]/ end=19
```

## parses: tree

```
Document[0,19]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,5] name="br" selfClosing name[1,3] content[5,5] startTag[0,5]
      childNodes[1]: Element[5,19] name="img" selfClosing name[6,9] content[19,19] startTag[5,19]
        attributes: Attribute[10,17] name="src" value="x" name[10,13] value[15,16]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<br /><img src="x" />
```

## prints {"mode":"minify"}: code

```
<br><img src=x>
```

## prints {"mode":"copy"}: code

```
<br/><img src='x'/>
```
