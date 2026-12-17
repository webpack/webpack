## tokenizes: tokens

```
attr[5,6|7,8] open[0,9|1,4] end=9
```

## parses: tree

```
Document[0,9]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,9] name="div" name[1,4] content[9,9] startTag[0,9]
        attributes: Attribute[5,8] name="a" value="1" name[5,6] value[7,8]
```

## parses: errors

```
warning[0,9]:expected-doctype-but-got-start-tag warning[9,9]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<div a="1"></div>
```

## prints {"mode":"copy"}: code

```
<div a=1>
```

## prints {"mode":"minify"}: code

```
<div a=1></div>
```
