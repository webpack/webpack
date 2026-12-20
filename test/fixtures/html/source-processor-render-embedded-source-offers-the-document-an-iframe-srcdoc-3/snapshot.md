## tokenizes: tokens

```
open[0,5|1,4] attr[13,19|21,41|20,21|41,42]" open[5,44|6,12|42,43]/ text[44,50] end=50
```

## parses: tree

```
Document[0,50]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,50] name="svg" svg name[1,4] content[5,44] startTag[0,5] endTag[44,50]
        childNodes: Element[5,44] name="iframe" svg selfClosing name[6,12] content[44,44] startTag[5,44]
          attributes: Attribute[13,42] name="srcdoc" value="<p>x</p>" name[13,19] value[21,41]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<svg><iframe srcdoc="&lt;p&gt;x&lt;/p&gt;" /></svg>
```

## prints {"mode":"minify"}: code

```
<svg><iframe srcdoc="<p>x</p>"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"as-written"}: code

```
<svg><iframe srcdoc="<p>x</p>"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<svg><iframe srcdoc="<p>x</p>"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
svg/foreign-element:"<svg><iframe srcdoc=\"<p>x</p>\"/></svg>"
```

## prints {"mode":"copy"}: code

```
<svg><iframe srcdoc="&lt;p&gt;x&lt;/p&gt;"/></svg>
```
