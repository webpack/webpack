## tokenizes: tokens

```
open[0,7|1,6] text[7,25] close[25,33|27,32] attr[41,45|47,63|46,47|63,64]" open[33,65|34,40] text[65,76] close[76,85|78,84] end=85
```

## parses: tree

```
Document[0,85]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,33] name="style" name[1,6] content[7,25] startTag[0,7] endTag[25,33]
        childNodes: Text[7,25] value=".a { color : red }"
      childNodes[1]: Element[33,85] name="script" name[34,40] content[65,76] startTag[33,65] endTag[76,85]
        attributes: Attribute[41,64] name="type" value="application/json" name[41,45] value[47,63]
        childNodes: Text[65,76] value="{ \"a\" : 1 }"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style>.a { color : red }</style><script type="application/json"
  >{ "a" : 1 }</script
>
```

## prints {"mode":"minify"}: code

```
<style>.a { color : red }</style><script type=application/json>{ "a" : 1 }</script>
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"css":".A { COLOR : RED }","json":"{ \"A\" : 1 }"}}}: code

```
<style>.A { COLOR : RED }</style><script type=application/json>{ "A" : 1 }</script>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<style>.a { color : red }</style><script type=application/json>{ "a" : 1 }</script>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
css/embedded-stylesheet:".a { color : red }" json:"{ \"a\" : 1 }"
```

## prints {"mode":"copy"}: code

```
<style>.a { color : red }</style><script type="application/json">{ "a" : 1 }</script>
```
