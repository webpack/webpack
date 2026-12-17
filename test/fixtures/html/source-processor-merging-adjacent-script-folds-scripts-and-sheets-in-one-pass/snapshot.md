## tokenizes: tokens

```
open[0,7|1,6] text[7,19] close[19,27|21,26] open[27,34|28,33] text[34,47] close[47,55|49,54] open[55,63|56,62] text[63,66] close[66,75|68,74] open[75,83|76,82] text[83,86] close[86,95|88,94] end=95
```

## parses: tree

```
Document[0,95]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,27] name="style" name[1,6] content[7,19] startTag[0,7] endTag[19,27]
        childNodes: Text[7,19] value="a{color:red}"
      childNodes[1]: Element[27,55] name="style" name[28,33] content[34,47] startTag[27,34] endTag[47,55]
        childNodes: Text[34,47] value="b{color:blue}"
      childNodes[2]: Element[55,75] name="script" name[56,62] content[63,66] startTag[55,63] endTag[66,75]
        childNodes: Text[63,66] value="a()"
      childNodes[3]: Element[75,95] name="script" name[76,82] content[83,86] startTag[75,83] endTag[86,95]
        childNodes: Text[83,86] value="b()"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style
  >a{color:red}</style
><style>b{color:blue}</style><script>a()</script><script>b()</script>
```

## prints {"mode":"minify","mergeStyles":true,"mergeScripts":true}: code

```
<style>a{color:red}b{color:blue}</style><script>a()
;b()</script>
```

## prints {"mode":"minify"}: code

```
<style>a{color:red}</style><style>b{color:blue}</style><script>a()</script><script>b()</script>
```

## prints {"mode":"copy"}: code

```
<style>a{color:red}</style><style>b{color:blue}</style><script>a()</script><script>b()</script>
```
