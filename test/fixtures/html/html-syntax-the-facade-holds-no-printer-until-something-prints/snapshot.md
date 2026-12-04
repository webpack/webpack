## tokenizes: tokens

```
open[0,3|1,2] text[3,4] close[4,8|6,7] end=8
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,8] name="p" name[1,2] content[3,4] startTag[0,3] endTag[4,8]
        childNodes: Text[3,4] value="x"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<p>x
```

## parses {"entry":"SourceProcessor","visit":{"fixture":"rootOnly"},"check":{"fixture":"logged"}}: visits

```
enter
exit
```

## parses {"entry":"SourceProcessor","visit":{"fixture":"rootOnly"},"check":{"fixture":"logged"}}: check

```
{"asserted":[["enter","exit"]]}
```
