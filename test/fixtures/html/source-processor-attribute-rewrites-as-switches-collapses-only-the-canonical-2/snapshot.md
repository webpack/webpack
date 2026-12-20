## tokenizes: tokens

```
attr[7,14|16,21|15,16|21,22]" open[0,23|1,6] end=23
```

## parses: tree

```
Document[0,23]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,23] name="input" selfClosing name[1,6] content[23,23] startTag[0,23]
        attributes: Attribute[7,22] name="checked" value="false" name[7,14] value[16,21]
```

## parses: errors

```
warning[0,23]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<input checked="false" />
```

## prints {"mode":"minify"}: code

```
<input checked=false>
```

## prints {"mode":"minify","transforms":{"collapseBooleanAttributes":"all"}}: code

```
<input checked>
```

## prints {"mode":"copy"}: code

```
<input checked="false">
```
