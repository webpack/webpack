## tokenizes: tokens

```
attr[8,15|17,19|16,17|19,20]" attr[21,32|34,34|33,34|34,35]" attr[36,43|45,50|44,45|50,51]" open[0,52|1,7] text[52,53] close[53,62|55,61] end=62
```

## parses: tree

```
Document[0,62]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,62] name="button" name[1,7] content[52,53] startTag[0,52] endTag[53,62]
        attributes[0]: Attribute[8,20] name="onclick" value="  " name[8,15] value[17,19]
        attributes[1]: Attribute[21,35] name="onmouseover" name[21,32] value[34,34]
        attributes[2]: Attribute[36,51] name="onfocus" value=" " name[36,43] value[45,50]
        childNodes: Text[52,53] value="x"
```

## parses: errors

```
warning[0,52]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<button onclick="  " onmouseover="" onfocus="&#32;">x</button>
```

## prints {"mode":"minify"}: code

```
<button onclick="  " onmouseover onfocus=" ">x</button>
```

## prints {"mode":"minify","renderEmbeddedSource":"decline"}: code

```
<button onclick="  " onmouseover onfocus=" ">x</button>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<button onclick="  " onmouseover onfocus=" ">x</button>
```
