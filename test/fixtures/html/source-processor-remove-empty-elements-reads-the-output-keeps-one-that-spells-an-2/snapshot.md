## tokenizes: tokens

```
attr[5,10|11,12] open[0,13|1,4] close[13,19|15,18] end=19
```

## parses: tree

```
Document[0,19]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,19] name="div" name[1,4] content[13,13] startTag[0,13] endTag[13,19]
        attributes: Attribute[5,12] name="class" value="x" name[5,10] value[11,12]
```

## parses: errors

```
warning[0,13]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div class="x"></div>
```

## prints {"mode":"minify"}: code

```
<div class=x></div>
```

## prints {"mode":"minify","removeEmptyElements":true}: code

```
<div class=x></div>
```

## prints {"mode":"copy"}: code

```
<div class=x></div>
```
