## tokenizes: tokens

```
attr[7,15|17,25|16,17|25,26]" open[0,27|1,6] end=27
```

## parses: tree

```
Document[0,27]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,27] name="input" selfClosing name[1,6] content[27,27] startTag[0,27]
        attributes: Attribute[7,26] name="disabled" value="disabled" name[7,15] value[17,25]
```

## parses: errors

```
warning[0,27]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<input disabled="disabled" />
```

## prints {"mode":"minify"}: code

```
<input disabled>
```

## prints {"mode":"minify","transforms":{"collapseBooleanAttributes":false}}: code

```
<input disabled=disabled>
```

## prints {"mode":"copy"}: code

```
<input disabled="disabled">
```
