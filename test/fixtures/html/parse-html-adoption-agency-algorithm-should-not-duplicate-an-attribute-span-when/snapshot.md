## tokenizes: tokens

```
attr[3,7|8,13] open[0,14|1,2] open[14,19|15,18] text[19,20] close[20,24|22,23] end=24
```

## parses: tree

```
Document[0,24]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,14] name="a" name[1,2] content[14,14] startTag[0,14]
        attributes: Attribute[3,13] name="href" value="x.png" name[3,7] value[8,13]
      childNodes[1]: Element[14,24] name="div" name[15,18] content[19,24] startTag[14,19]
        childNodes: Element[0,24] name="a"
          attributes: Attribute[-1,-1] name="href" value="x.png"
          childNodes: Text[19,20] value="y"
```

## parses: errors

```
warning[0,14]:expected-doctype-but-got-start-tag warning[20,24]:adoption-agency-1.3 warning[24,24]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<a href="x.png"></a><div><a href="x.png">y</a></div>
```

## prints {"mode":"minify"}: code

```
<a href=x.png></a><div><a href=x.png>y</a></div>
```

## prints {"mode":"copy"}: code

```
<a href=x.png><div>y</a>
```
