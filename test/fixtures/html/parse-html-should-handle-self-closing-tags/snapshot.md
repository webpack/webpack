## tokenizes: tokens

```
open[0,8|1,6|6,7]/ end=8
```

## parses: tree

```
Document[0,8]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,8] name="input" selfClosing name[1,6] content[8,8] startTag[0,8]
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<input />
```

## prints {"mode":"minify"}: code

```
<input>
```

## prints {"mode":"copy"}: code

```
<input/>
```
