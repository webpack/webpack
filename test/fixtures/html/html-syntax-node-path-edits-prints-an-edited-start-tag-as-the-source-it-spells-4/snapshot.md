## tokenizes: tokens

```
attr[7,11|12,16] attr[19,27|-1,-1] open[0,28|1,6] end=28
```

## parses: tree

```
Document[0,28]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,28] name="input" selfClosing name[1,6] content[28,28] startTag[0,28]
        attributes[0]: Attribute[7,16] name="type" value="text" name[7,11] value[12,16]
        attributes[1]: Attribute[19,27] name="disabled" name[19,27]
```

## parses: errors

```
warning[0,28]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<input type="text" disabled />
```

## prints {"mode":"copy"}: code

```
<input type=text   disabled>
```

## prints {"mode":"minify"}: code

```
<input type=text disabled>
```

## prints {"mode":"beautify","visit":{"types":["Element"],"exit":false,"at":[{"type":"Element","name":"input","do":"insert","args":[{"Field":"attributes"},"name=n"]}]}}: code

```
<input type="text" disabled name="n" />
```

## prints {"mode":"beautify","visit":{"types":["Element"],"exit":false,"at":[{"type":"Element","name":"input","do":"insert","args":[{"Field":"attributes"},"name=n"]}]}}: visits

```
Element[0,0]
Element[0,0]
Element[0,0]
Element[0,28] !insert
```

## prints {"mode":"minify","visit":{"types":["Element"],"exit":false,"at":[{"type":"Element","name":"input","do":"insert","args":[{"Field":"attributes"},"name=n"]}]}}: code

```
<input type=text disabled name=n>
```

## prints {"mode":"minify","visit":{"types":["Element"],"exit":false,"at":[{"type":"Element","name":"input","do":"insert","args":[{"Field":"attributes"},"name=n"]}]}}: visits

```
Element[0,0]
Element[0,0]
Element[0,0]
Element[0,28] !insert
```
