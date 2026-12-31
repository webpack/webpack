## tokenizes: tokens

```
open[0,3|1,2] text[3,4] open[4,7|5,6] text[7,8] attr[11,18|20,26|19,20|26,27]" open[8,28|9,10] text[28,29] close[29,33|31,32] text[33,34] close[34,38|36,37] text[38,39] close[39,43|41,42] end=43
```

## parses: tree

```
Document[0,43]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,43] name="p" name[1,2] content[3,39] startTag[0,3] endTag[39,43]
        childNodes[0]: Text[3,4] value="1"
        childNodes[1]: Element[4,33] name="b" name[5,6] content[7,29] startTag[4,7] endTag[29,33]
          childNodes[0]: Text[7,8] value="2"
          childNodes[1]: Element[8,33] name="i" name[9,10] content[28,33] startTag[8,28]
            attributes: Attribute[11,27] name="onclick" value="f( 1 )" name[11,18] value[20,26]
            childNodes: Text[28,29] value="3"
        childNodes[2]: Element[0,38] name="i"
          attributes: Attribute[-1,-1] name="onclick" value="f( 1 )"
          childNodes: Text[33,34] value="4"
        childNodes[3]: Text[38,39] value="5"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[29,33]:adoption-agency-1.3
```

## prints {"mode":"beautify"}: code

```
<p>1<b>2<i onclick="f( 1 )">3</i></b><i onclick="f( 1 )">4</i>5</p>
```

## prints {"mode":"minify"}: code

```
<p>1<b>2<i onclick="f( 1 )">3</i></b><i onclick="f( 1 )">4</i>5
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"javascript/event-handler":"f(1)"}}}: code

```
<p>1<b>2<i onclick=f(1)>3</i></b><i onclick=f(1)>4</i>5
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<p>1<b>2<i onclick="f( 1 )">3</i></b><i onclick="f( 1 )">4</i>5
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
javascript/event-handler:"f( 1 )" javascript/event-handler:"f( 1 )"
```

## prints {"mode":"copy"}: code

```
<p>1<b>2<i onclick="f( 1 )">3</b>4</i>5</p>
```
