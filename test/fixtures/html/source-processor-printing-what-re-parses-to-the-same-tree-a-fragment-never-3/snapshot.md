## tokenizes: tokens

```
open[0,6|1,5] text[6,8] end=8
```

## parses: tree

```
Document[0,8]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,6] name="meta" selfClosing name[1,5] content[6,6] startTag[0,6]
      childNodes[1]: Text[6,7] value=" "
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[7,8] value="x"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<meta /> x
```

## prints {"mode":"minify"}: code

```
<meta>x
```

## parses {"options":{"fragmentContext":"div","scripting":true}}: tree

```
Document[0,8]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,6] name="meta" selfClosing name[1,5] content[6,6] startTag[0,6]
    childNodes[1]: Text[6,8] value=" x"
```

## prints {"mode":"minify","fragmentContext":"div"}: code

```
<meta> x
```

## prints {"mode":"minify","transforms":{"comments":true},"fragmentContext":"div"}: code

```
<meta> x
```

## prints {"mode":"copy"}: code

```
<meta> x
```
