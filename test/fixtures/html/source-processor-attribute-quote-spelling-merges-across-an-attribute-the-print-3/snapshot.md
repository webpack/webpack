## tokenizes: tokens

```
attr[7,12|13,19] open[0,20|1,6] text[20,33] close[33,41|35,40] open[41,48|42,47] text[48,62] close[62,70|64,69] end=70
```

## parses: tree

```
Document[0,70]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,41] name="style" name[1,6] content[20,33] startTag[0,20] endTag[33,41]
        attributes: Attribute[7,19] name="media" value="screen" name[7,12] value[13,19]
        childNodes: Text[20,33] value=".a{color:red}"
      childNodes[1]: Element[41,70] name="style" name[42,47] content[48,62] startTag[41,48] endTag[62,70]
        childNodes: Text[48,62] value=".b{color:blue}"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,20]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style media="screen">.a{color:red}</style><style>.b{color:blue}</style>
```

## prints {"mode":"minify"}: code

```
<style media=screen>.a{color:red}</style><style>.b{color:blue}</style>
```

## prints {"mode":"minify","removeRedundantAttributes":"all","mergeStyles":true}: code

```
<style media=screen>.a{color:red}</style><style>.b{color:blue}</style>
```

## prints {"mode":"copy"}: code

```
<style media=screen>.a{color:red}</style><style>.b{color:blue}</style>
```
