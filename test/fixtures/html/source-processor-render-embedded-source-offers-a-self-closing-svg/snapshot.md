## tokenizes: tokens

```
open[0,6|1,4|4,5]/ end=6
```

## parses: tree

```
Document[0,6]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,6] name="svg" svg name[1,4] content[6,6] startTag[0,6]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<svg />
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
svg/foreign-element:"<svg/>"
```

## prints {"mode":"minify"}: code

```
<svg/>
```

## prints {"mode":"minify","renderEmbeddedSource":"as-written"}: code

```
<svg/>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<svg/>
```

## prints {"mode":"copy"}: code

```
<svg/>
```
