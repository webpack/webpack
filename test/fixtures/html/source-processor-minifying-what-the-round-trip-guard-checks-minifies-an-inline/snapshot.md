## tokenizes: tokens

```
open[0,4|1,3] open[4,8|5,7] text[8,9] open[9,13|10,12] text[13,14] open[14,18|15,17] open[18,25|19,24] text[25,50] close[50,58|52,57] end=58
```

## parses: tree

```
Document[0,58]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,58] name="ul" name[1,3] content[4,58] startTag[0,4]
        childNodes: Element[4,58] name="li" name[5,7] content[8,58] startTag[4,8]
          childNodes[0]: Text[8,9] value="a"
          childNodes[1]: Element[9,58] name="ul" name[10,12] content[13,58] startTag[9,13]
            childNodes[0]: Text[13,14] value="\n"
            childNodes[1]: Element[14,58] name="li" name[15,17] content[18,58] startTag[14,18]
              childNodes: Element[18,58] name="style" name[19,24] content[25,50] startTag[18,25] endTag[50,58]
                childNodes: Text[25,50] value="  a { color : #ff0000 }  "
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag warning[58,58]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<ul><li>a<ul>
<li><style>  a { color : #ff0000 }  </style></li></ul></li></ul>
```

## prints {"mode":"minify"}: code

```
<ul><li>a<ul>
<li><style>  a { color : #ff0000 }  </style></ul></ul>
```

## prints {"mode":"minify","collapseWhitespace":"smart","mergeStyles":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"removeRedundantAttributes":"all","sortAttributes":true,"sortTokenLists":true,"renderEmbeddedSource":"builtin"}: code

```
<ul><li>a<ul><li><style>a{color:red}</style></ul></ul>
```

## prints {"mode":"copy"}: code

```
<ul><li>a<ul>
<li><style>  a { color : #ff0000 }  </style>
```
