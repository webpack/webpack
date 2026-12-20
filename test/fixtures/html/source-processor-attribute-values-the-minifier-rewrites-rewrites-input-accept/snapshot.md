## tokenizes: tokens

```
attr[7,13|15,32|14,15|32,33]' open[0,34|1,6] end=34
```

## parses: tree

```
Document[0,34]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,34] name="input" selfClosing name[1,6] content[34,34] startTag[0,34]
        attributes: Attribute[7,33] name="accept" value=" image/*  , .png " name[7,13] value[15,32]
```

## parses: errors

```
warning[0,34]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<input accept=" image/*  , .png " />
```

## prints {"mode":"minify"}: code

```
<input accept=image/*,.png>
```

## prints {"mode":"copy"}: code

```
<input accept=' image/*  , .png '>
```
