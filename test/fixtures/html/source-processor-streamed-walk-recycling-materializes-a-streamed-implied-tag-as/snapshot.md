## tokenizes: tokens

```
open[0,4|1,3] open[4,11|5,10] text[11,23] close[23,31|25,30] open[31,34|32,33] text[34,35] close[35,39|37,38] end=39
```

## parses: tree

```
Document[0,39]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[4,31] name="style" name[5,10] content[11,23] startTag[4,11] endTag[23,31]
        childNodes: Text[11,23] value="a{color:red}"
      childNodes[1]: Element[31,39] name="p" name[32,33] content[34,35] startTag[31,34] endTag[35,39]
        childNodes: Text[34,35] value="x"
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag warning[0,4]:unexpected-start-tag-ignored
```

## prints {"mode":"beautify"}: code

```
<body><style>a{color:red}</style><p>x</p></body>
```

## prints {"mode":"minify"}: code

```
<body><style>a{color:red}</style><p>x</body>
```

## prints {"mode":"minify","removeImpliedTags":true}: code

```
<body><style>a{color:red}</style><p>x
```

## prints {"mode":"copy"}: code

```
<tr><style>a{color:red}</style><p>x</p>
```
