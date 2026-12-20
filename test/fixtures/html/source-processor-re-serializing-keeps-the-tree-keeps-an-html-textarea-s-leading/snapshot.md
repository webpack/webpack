## tokenizes: tokens

```
open[0,10|1,9] text[10,12] end=12
```

## parses: tree

```
Document[0,12]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,12] name="textarea" name[1,9] content[10,12] startTag[0,10]
        childNodes: Text[10,12] value="y"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[12,12]:expected-named-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<textarea>
y</textarea>
```

## prints {"mode":"copy"}: code

```
<textarea>
y
```

## prints {"mode":"minify"}: code

```
<textarea>y</textarea>
```
