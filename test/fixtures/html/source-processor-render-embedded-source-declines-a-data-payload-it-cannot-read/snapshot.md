## tokenizes: tokens

```
attr[5,8|10,36|9,10|36,37]" open[0,38|1,4] attr[41,45|47,69|46,47|69,70]" open[38,71|39,40] text[71,72] close[72,76|74,75] attr[79,83|85,110|84,85|110,111]" open[76,112|77,78] text[112,113] close[113,117|115,116] end=117
```

## parses: tree

```
Document[0,117]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,38] name="img" selfClosing name[1,4] content[38,38] startTag[0,38]
        attributes: Attribute[5,37] name="src" value="data:image/png;base64,AAAA" name[5,8] value[10,36]
      childNodes[1]: Element[38,76] name="a" name[39,40] content[71,72] startTag[38,71] endTag[72,76]
        attributes: Attribute[41,70] name="href" value="data:application/json," name[41,45] value[47,69]
        childNodes: Text[71,72] value="b"
      childNodes[2]: Element[76,117] name="a" name[77,78] content[112,113] startTag[76,112] endTag[113,117]
        attributes: Attribute[79,111] name="href" value="data:application/json,{\n}" name[79,83] value[85,110]
        childNodes: Text[112,113] value="c"
```

## parses: errors

```
warning[0,38]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<img src="data:image/png;base64,AAAA" /><a href="data:application/json,">b</a><a
  href="data:application/json,{
}"
  >c</a
>
```

## prints {"mode":"minify"}: code

```
<img src=data:image/png;base64,AAAA><a href=data:application/json,>b</a><a href="data:application/json,{
}">c</a>
```

## prints {"mode":"minify","renderEmbeddedSource":"decline"}: code

```
<img src=data:image/png;base64,AAAA><a href=data:application/json,>b</a><a href="data:application/json,{
}">c</a>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<img src=data:image/png;base64,AAAA><a href=data:application/json,>b</a><a href="data:application/json,{
}">c</a>
```

## prints {"mode":"copy"}: code

```
<img src="data:image/png;base64,AAAA"><a href="data:application/json,">b</a><a href="data:application/json,{
}">c</a>
```
