## tokenizes: tokens

```
open[0,7|1,6] text[7,20] close[20,28|22,27] open[28,36|29,35] text[36,43] close[43,52|45,51] end=52
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,28] name="style" name[1,6] content[7,20] startTag[0,7] endTag[20,28]
        childNodes: Text[7,20] value=".a{color:red}"
      childNodes[1]: Element[28,52] name="script" name[29,35] content[36,43] startTag[28,36] endTag[43,52]
        childNodes: Text[36,43] value="var a=1"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<style>.a{color:red}</style><script>var a=1</script>
```

## prints {"mode":"minify","renderEmbeddedSource":{"fixture":"recordHost"},"check":{"fixture":"hostsSeen"}}: code

```
<style>.a{color:red}</style><script>var a=1</script>
```

## prints {"mode":"minify","renderEmbeddedSource":{"fixture":"recordHost"},"check":{"fixture":"hostsSeen"}}: check

```
{"asserted":[["html"]]}
```
