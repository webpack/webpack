## tokenizes: tokens

```
attr[7,15|-1,-1] open[0,16|1,6] end=16
```

## parses: tree

```
Document[0,16]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,16] name="input" selfClosing name[1,6] content[16,16] startTag[0,16]
        attributes: Attribute[7,15] name="disabled" name[7,15]
```

## parses: errors

```
warning[0,16]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<input disabled />
```

## prints {"mode":"minify"}: code

```
<input disabled>
```

## prints {"mode":"copy"}: code

```
<input disabled>
```

## prints {"mode":"beautify","visit":{"types":["Element"],"exit":false,"at":[{"type":"Element","name":"input","do":"insert","args":[{"Field":"attributes"},"readonly"]}]}}: code

```
<input disabled readonly />
```

## prints {"mode":"beautify","visit":{"types":["Element"],"exit":false,"at":[{"type":"Element","name":"input","do":"insert","args":[{"Field":"attributes"},"readonly"]}]}}: visits

```
Element[0,0]
Element[0,0]
Element[0,0]
Element[0,16] !insert
```
