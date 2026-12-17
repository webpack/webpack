## tokenizes: tokens

```
open[0,8|1,6|6,7]/ text[8,11] close[11,19|13,18] open[19,27|20,25|25,26]/ text[27,30] close[30,38|32,37] end=38
```

## parses: tree

```
Document[0,38]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,19] name="title" name[1,6] content[8,11] startTag[0,8] endTag[11,19]
        childNodes: Text[8,11] value="<b>"
      childNodes[1]: Element[19,38] name="style" name[20,25] content[27,30] startTag[19,27] endTag[30,38]
        childNodes: Text[27,30] value="<b>"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[0,8]:non-void-html-element-start-tag-with-trailing-solidus warning[19,27]:non-void-html-element-start-tag-with-trailing-solidus
```

## prints {"mode":"beautify"}: code

```
<title /><b></title><style /><b></style>
```

## prints {"mode":"minify"}: code

```
<title><b></title><style><b></style>
```

## prints {"mode":"copy"}: code

```
<title/><b></title><style/><b></style>
```
