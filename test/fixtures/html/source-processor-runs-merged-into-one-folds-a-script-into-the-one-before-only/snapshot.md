## tokenizes: tokens

```
open[0,3|1,2] open[3,11|4,10] text[11,14] close[14,23|16,22] text[23,24] open[24,32|25,31] text[32,35] close[35,44|37,43] open[44,52|45,51] text[52,55] close[55,64|57,63] comment[64,72|68,69|64,68]<!-- open[72,80|73,79] text[80,83] close[83,92|85,91] end=92
```

## parses: tree

```
Document[0,92]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,92] name="p" name[1,2] content[3,92] startTag[0,3]
        childNodes[0]: Element[3,23] name="script" name[4,10] content[11,14] startTag[3,11] endTag[14,23]
          childNodes: Text[11,14] value="a()"
        childNodes[1]: Text[23,24] value="x"
        childNodes[2]: Element[24,44] name="script" name[25,31] content[32,35] startTag[24,32] endTag[35,44]
          childNodes: Text[32,35] value="b()"
        childNodes[3]: Element[44,64] name="script" name[45,51] content[52,55] startTag[44,52] endTag[55,64]
          childNodes: Text[52,55] value="c()"
        childNodes[4]: Comment[64,72] value="x"
        childNodes[5]: Element[72,92] name="script" name[73,79] content[80,83] startTag[72,80] endTag[83,92]
          childNodes: Text[80,83] value="d()"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p
  ><script>a()</script>x<script>b()</script
  ><script>c()</script
  ><!--x--><script>d()</script></p
>
```

## prints {"mode":"minify"}: code

```
<p><script>a()</script>x<script>b()</script><script>c()</script><script>d()</script>
```

## prints {"mode":"minify","mergeScripts":true}: code

```
<p><script>a()</script>x<script>b()
;c()
;d()</script>
```

## prints {"mode":"copy"}: code

```
<p><script>a()</script>x<script>b()</script><script>c()</script><!--x--><script>d()</script>
```
