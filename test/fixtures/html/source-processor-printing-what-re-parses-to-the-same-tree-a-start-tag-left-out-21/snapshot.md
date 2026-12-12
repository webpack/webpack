## tokenizes: tokens

```
open[0,6|1,5] open[6,9|7,8] text[9,10] end=10
```

## parses: tree

```
Document[0,10]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,10] name="body" name[1,5] content[6,10] startTag[0,6]
      childNodes: Element[6,10] name="p" name[7,8] content[9,10] startTag[6,9]
        childNodes: Text[9,10] value="x"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<body><p>x</p></body>
```

## prints {"mode":"minify"}: code

```
<body><p>x</body>
```

## prints {"mode":"minify","removeImpliedTags":"all"}: code

```
<p>x
```

## prints {"mode":"copy"}: code

```
<body><p>x
```
