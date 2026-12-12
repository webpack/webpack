## tokenizes: tokens

```
attr[3,8|10,16|9,10|16,17]' open[0,18|1,2] text[18,19] attr[22,27|29,37|28,29|37,38]' open[19,39|20,21] text[39,40] end=40
```

## parses: tree

```
Document[0,40]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,19] name="p" name[1,2] content[18,19] startTag[0,18]
        attributes: Attribute[3,17] name="style" value=" " name[3,8] value[10,16]
        childNodes: Text[18,19] value="x"
      childNodes[1]: Element[19,40] name="p" name[20,21] content[39,40] startTag[19,39]
        attributes: Attribute[22,38] name="style" value="a:b;" name[22,27] value[29,37]
        childNodes: Text[39,40] value="y"
```

## parses: errors

```
warning[0,18]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p style='&#x20;'>x</p><p style='a:b&#59;'>y</p>
```

## prints {"mode":"minify"}: code

```
<p style=" ">x<p style=a:b;>y
```

## prints {"mode":"minify","removeEmptyAttributes":true,"renderEmbeddedSource":"builtin"}: code

```
<p>x<p style=a:b>y
```

## prints {"mode":"copy"}: code

```
<p style='&#x20;'>x<p style='a:b&#59;'>y
```
