## tokenizes: tokens

```
open[0,8|1,7] text[8,22] close[22,31|24,30] text[31,32] open[32,40|33,39] text[40,108] close[108,117|110,116] text[117,118] end=118
```

## parses: tree

```
Document[0,118]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,31] name="script" name[1,7] content[8,22] startTag[0,8] endTag[22,31]
        childNodes: Text[8,22] value="alert('test');"
      childNodes[1]: Text[31,32] value="\n"
      childNodes[2]: Element[32,117] name="script" name[33,39] content[40,108] startTag[32,40] endTag[108,117]
        childNodes: Text[40,108] value="\n  document.getElementById(\"demo\").innerHTML = \"Hello JavaScript!\";\n"
      childNodes[3]: Text[117,118] value="\n"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script>alert('test');</script>
<script>
  document.getElementById("demo").innerHTML = "Hello JavaScript!";
</script>

```

## prints {"mode":"minify"}: code

```
<script>alert('test');</script><script>
  document.getElementById("demo").innerHTML = "Hello JavaScript!";
</script>
```
