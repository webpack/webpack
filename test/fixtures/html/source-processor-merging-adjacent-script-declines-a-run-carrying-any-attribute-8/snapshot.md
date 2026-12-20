## tokenizes: tokens

```
open[0,8|1,7] text[8,11] close[11,20|13,19] attr[28,33|34,35] open[20,36|21,27] text[36,39] close[39,48|41,47] end=48
```

## parses: tree

```
Document[0,48]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,20] name="script" name[1,7] content[8,11] startTag[0,8] endTag[11,20]
        childNodes: Text[8,11] value="a()"
      childNodes[1]: Element[20,48] name="script" name[21,27] content[36,39] startTag[20,36] endTag[39,48]
        attributes: Attribute[28,35] name="nonce" value="n" name[28,33] value[34,35]
        childNodes: Text[36,39] value="b()"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script>a()</script><script nonce="n">b()</script>
```

## prints {"mode":"minify"}: code

```
<script>a()</script><script nonce=n>b()</script>
```

## prints {"mode":"minify","mergeScripts":true}: code

```
<script>a()</script><script nonce=n>b()</script>
```

## prints {"mode":"copy"}: code

```
<script>a()</script><script nonce=n>b()</script>
```
