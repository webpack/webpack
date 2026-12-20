## tokenizes: tokens

```
open[0,5|1,4] open[5,10|6,9] end=10
```

## parses: tree

```
Document[0,10]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,10] name="zzz" name[1,4] content[5,10] startTag[0,5]
        childNodes: Element[5,10] name="zzz" name[6,9] content[10,10] startTag[5,10]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[10,10]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<ZZZ><zzz></zzz></ZZZ>
```

## prints {"mode":"minify"}: code

```
<zzz><zzz></zzz></zzz>
```

## prints {"mode":"copy"}: code

```
<ZZZ><zzz>
```
