## tokenizes: tokens

```
open[0,6|1,5] attr[9,13|15,43|14,15|43,44]" open[6,45|7,8] close[45,49|47,48] close[49,56|51,55] end=56
```

## parses: tree

```
Document[0,56]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,56] name="span" name[1,5] content[6,49] startTag[0,6] endTag[49,56]
        childNodes: Element[6,49] name="a" name[7,8] content[45,45] startTag[6,45] endTag[45,49]
          attributes: Attribute[9,44] name="href" value="javascript:\"<>\"" name[9,13] value[15,43]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<span><a href='javascript:"&lt;>"'></a></span>
```

## prints {"mode":"minify"}: code

```
<span><a href='javascript:"<>"'></a></span>
```

## prints {"mode":"copy"}: code

```
<span><a href="javascript:&quot;&lt;>&quot;"></a></span>
```
