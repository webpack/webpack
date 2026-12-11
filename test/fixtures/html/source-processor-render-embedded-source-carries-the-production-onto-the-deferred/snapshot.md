## tokenizes: tokens

```
open[0,8|1,7] text[8,11] close[11,20|13,19] attr[28,32|34,40|33,34|40,41]" open[20,42|21,27] text[42,52] close[52,61|54,60] end=61
```

## parses: tree

```
Document[0,61]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,20] name="script" name[1,7] content[8,11] startTag[0,8] endTag[11,20]
        childNodes: Text[8,11] value="a()"
      childNodes[1]: Element[20,61] name="script" name[21,27] content[42,52] startTag[20,42] endTag[52,61]
        attributes: Attribute[28,41] name="type" value="module" name[28,32] value[34,40]
        childNodes: Text[42,52] value="import \"x\""
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script>a()</script><script type="module">import "x"</script>
```

## prints {"mode":"minify"}: code

```
<script>a()</script><script type=module>import "x"</script>
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":{"name":"decline","async":true}}: code

```
<script>a()</script><script type=module>import "x"</script>
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":"offers"}: code

```
<script>a()</script><script type=module>import "x"</script>
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":"offers"}: offers

```
javascript/script:"a()" javascript/module:"import \"x\""
```
