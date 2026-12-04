## tokenizes: tokens

```
open[0,8|1,7] text[8,11] close[11,20|13,19] open[20,27|21,26] text[27,39] close[39,47|41,46] open[47,55|48,54] text[55,58] close[58,67|60,66] end=67
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,20] name="script" name[1,7] content[8,11] startTag[0,8] endTag[11,20]
        childNodes: Text[8,11] value="a()"
      childNodes[1]: Element[20,47] name="style" name[21,26] content[27,39] startTag[20,27] endTag[39,47]
        childNodes: Text[27,39] value="a{color:red}"
      childNodes[2]: Element[47,67] name="script" name[48,54] content[55,58] startTag[47,55] endTag[58,67]
        childNodes: Text[55,58] value="b()"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<script>a()</script><style>a{color:red}</style><script>b()</script>
```

## prints {"mode":"minify","mergeScripts":true}: code

```
<script>a()</script><style>a{color:red}</style><script>b()</script>
```
