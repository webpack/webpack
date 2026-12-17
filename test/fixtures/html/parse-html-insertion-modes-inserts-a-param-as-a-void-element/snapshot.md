## tokenizes: tokens

```
open[0,7|1,6] text[7,8] end=8
```

## parses: tree

```
Document[0,8]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,7] name="param" selfClosing name[1,6] content[7,7] startTag[0,7]
      childNodes[1]: Text[7,8] value="A"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<param />A
```

## prints {"mode":"minify"}: code

```
<param>A
```

## prints {"mode":"copy"}: code

```
<param>A
```
