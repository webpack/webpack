## tokenizes: tokens

```
open[0,3|1,2] text[3,4] open[4,11|5,10] text[11,14] close[14,22|16,21] attr[27,32|34,40|33,34|40,41]" open[22,42|23,26] close[42,48|44,47] open[48,55|49,54] text[55,64] close[64,72|66,71] open[72,79|73,78] text[79,92] close[92,100|94,99] open[100,108|101,107] text[108,109] close[109,118|111,117] end=118
```

## parses: tree

```
Document[0,118]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,22] name="p" name[1,2] content[3,22] startTag[0,3]
        childNodes[0]: Text[3,4] value="x"
        childNodes[1]: Element[4,22] name="style" name[5,10] content[11,14] startTag[4,11] endTag[14,22]
          childNodes: Text[11,14] value="a{}"
      childNodes[1]: Element[22,48] name="div" name[23,26] content[42,42] startTag[22,42] endTag[42,48]
        attributes: Attribute[27,41] name="style" value="color:" name[27,32] value[34,40]
      childNodes[2]: Element[48,72] name="style" name[49,54] content[55,64] startTag[48,55] endTag[64,72]
        childNodes: Text[55,64] value=".a{--x:f("
      childNodes[3]: Element[72,100] name="style" name[73,78] content[79,92] startTag[72,79] endTag[92,100]
        childNodes: Text[79,92] value=".b{color:red}"
      childNodes[4]: Element[100,118] name="script" name[101,107] content[108,109] startTag[100,108] endTag[109,118]
        childNodes: Text[108,109] value="1"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p>x<style>a{}</style></p><div
  style="color:"
></div><style>.a{--x:f(</style><style>.b{color:red}</style><script>1</script>
```

## prints {"mode":"minify"}: code

```
<p>x<style>a{}</style><div style=color:></div><style>.a{--x:f(</style><style>.b{color:red}</style><script>1</script>
```

## prints {"mode":"copy"}: code

```
<p>x<style>a{}</style><div style="color:"></div><style>.a{--x:f(</style><style>.b{color:red}</style><script>1</script>
```

## prints {"mode":"minify","mergeStyles":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"renderEmbeddedSource":"builtin"}: code

```
<p>x</p><style>.a{--x:f(</style><style>.b{color:red}</style><script>1</script>
```

## prints {"print":"processAsync","mode":"minify","mergeStyles":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"renderEmbeddedSource":"builtin"}: code

```
<p>x</p><style>.a{--x:f(</style><style>.b{color:red}</style><script>1</script>
```
