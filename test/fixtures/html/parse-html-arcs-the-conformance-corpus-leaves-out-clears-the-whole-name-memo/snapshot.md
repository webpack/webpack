## tokenizes: tokens

```
open[0,4|1,3] open[4,8|5,7] end=8
```

## parses: tree

```
Document[0,8]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,8] name="zz" name[1,3] content[4,8] startTag[0,4]
        childNodes: Element[4,8] name="zz" name[5,7] content[8,8] startTag[4,8]
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag warning[8,8]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<zz><Zz></Zz></zz>
```

## prints {"mode":"minify"}: code

```
<zz><zz></zz></zz>
```

## prints {"mode":"copy"}: code

```
<zz><Zz>
```
