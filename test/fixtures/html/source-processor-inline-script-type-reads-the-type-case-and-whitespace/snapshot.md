## tokenizes: tokens

```
attr[8,12|14,36|13,14|36,37]" open[0,38|1,7] text[38,53] close[53,62|55,61] end=62
```

## parses: tree

```
Document[0,62]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,62] name="script" name[1,7] content[38,53] startTag[0,38] endTag[53,62]
        attributes: Attribute[8,37] name="type" value=" APPLICATION/JSON " name[8,12] value[14,36]
        childNodes: Text[38,53] value="  { \"a\" : 1 }  "
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,38]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script type=" APPLICATION&#47;JSON ">  { "a" : 1 }  </script>
```

## prints {"mode":"minify"}: code

```
<script type=" APPLICATION/JSON ">  { "a" : 1 }  </script>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<script type=" APPLICATION/JSON ">{"a":1}</script>
```
