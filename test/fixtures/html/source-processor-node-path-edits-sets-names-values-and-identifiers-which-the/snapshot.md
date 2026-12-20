## tokenizes: tokens

```
open[0,3|1,2] text[3,4] close[4,8|6,7] attr[11,15|16,17] open[8,18|9,10] text[18,19] close[19,23|21,22] comment[23,31|27,28|23,27]<!-- end=31
```

## parses: tree

```
Document[0,31]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,8] name="i" name[1,2] content[3,4] startTag[0,3] endTag[4,8]
        childNodes: Text[3,4] value="a"
      childNodes[1]: Element[8,23] name="a" name[9,10] content[18,19] startTag[8,18] endTag[19,23]
        attributes: Attribute[11,17] name="href" value="x" name[11,15] value[16,17]
        childNodes: Text[18,19] value="t"
      childNodes[2]: Comment[23,31] value="c"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<i>a</i><a href="x">t</a><!--c-->
```

## prints {"mode":"minify"}: code

```
<i>a</i><a href=x>t</a>
```

## prints {"mode":"copy"}: code

```
<i>a</i><a href=x>t</a><!--c-->
```
