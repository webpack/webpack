## tokenizes: tokens

```
attr[6,10|12,25|11,12|25,26]' attr[27,34|36,50|35,36|50,51]' open[0,52|1,5] end=52
```

## parses: tree

```
Document[0,52]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,52] name="meta" selfClosing name[1,5] content[52,52] startTag[0,52]
        attributes[0]: Attribute[6,26] name="name" value="viewport" name[6,10] value[12,25]
        attributes[1]: Attribute[27,51] name="content" value=" a = 1 ,  b=2 " name[27,34] value[36,50]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,52]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<meta name="&#118;iewport" content=" a = 1 ,  b=2 " />
```

## prints {"mode":"minify"}: code

```
<meta name=viewport content="a=1,b=2">
```

## prints {"mode":"copy"}: code

```
<meta name='&#118;iewport' content=' a = 1 ,  b=2 '>
```
