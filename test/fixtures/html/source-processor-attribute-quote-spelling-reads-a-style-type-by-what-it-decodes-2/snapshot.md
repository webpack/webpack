## tokenizes: tokens

```
attr[7,11|13,21|12,13|21,22]" open[0,23|1,6] text[23,44] close[44,52|46,51] end=52
```

## parses: tree

```
Document[0,52]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,52] name="style" name[1,6] content[23,44] startTag[0,23] endTag[44,52]
        attributes: Attribute[7,22] name="type" value="text/foo" name[7,11] value[13,21]
        childNodes: Text[23,44] value=".a {  color : red ; }"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,23]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style type="text/foo">.a {  color : red ; }</style>
```

## prints {"mode":"minify"}: code

```
<style type=text/foo>.a {  color : red ; }</style>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<style type=text/foo>.a {  color : red ; }</style>
```
