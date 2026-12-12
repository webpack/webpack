## tokenizes: tokens

```
open[0,4|1,3] open[4,11|5,10] text[11,23] close[23,31|25,30] end=31
```

## parses: tree

```
Document[0,31]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[4,31] name="style" name[5,10] content[11,23] startTag[4,11] endTag[23,31]
        childNodes: Text[11,23] value="a{color:red}"
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag warning[0,4]:unexpected-start-tag-ignored
```

## prints {"mode":"beautify"}: code

```
<body><style>a{color:red}</style></body>
```

## prints {"mode":"minify","removeImpliedTags":true}: code

```
<body><style>a{color:red}</style>
```

## prints {"mode":"copy"}: code

```
<tr><style>a{color:red}</style>
```
