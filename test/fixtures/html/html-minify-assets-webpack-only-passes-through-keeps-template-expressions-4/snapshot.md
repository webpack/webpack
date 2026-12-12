## tokenizes: tokens

```
open[0,3|1,2] warning[9,10]:unknown-named-character-reference text[3,12] end=12
```

## parses: tree

```
Document[0,12]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,12] name="p" name[1,2] content[3,12] startTag[0,3]
        childNodes: Text[3,12] value="a &foo; b"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[9,10]:unknown-named-character-reference
```

## prints {"mode":"beautify"}: code

```
<p>a &foo; b</p>
```

## prints {"mode":"minify"}: code

```
<p>a &foo; b
```

## prints {"mode":"copy"}: code

```
<p>a &foo; b
```
