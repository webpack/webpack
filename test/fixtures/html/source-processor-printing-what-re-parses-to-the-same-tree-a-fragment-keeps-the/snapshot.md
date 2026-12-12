## tokenizes: tokens

```
open[0,6|1,5] text[6,7] open[7,12|8,11] end=12
```

## parses: tree

```
Document[0,12]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,12] name="body" name[1,5] content[6,12] startTag[0,6]
      childNodes[0]: Text[6,7] value="\n"
      childNodes[1]: Element[7,12] name="div" name[8,11] content[12,12] startTag[7,12]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[12,12]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<body>
<div></div></body>
```

## prints {"mode":"minify","fragmentContext":"div"}: code

```

<div></div>
```

## prints {"mode":"copy"}: code

```
<body>
<div>
```
