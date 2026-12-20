## tokenizes: tokens

```
open[0,5|1,4] text[5,10] comment[10,34|14,31|10,14]<!-- text[34,39] open[39,42|40,41] text[42,131] close[131,135|133,134] text[135,136] close[136,142|138,141] text[142,143] end=143
```

## parses: tree

```
Document[0,143]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,142] name="div" name[1,4] content[5,136] startTag[0,5] endTag[136,142]
        childNodes[0]: Text[5,10] value="\n    "
        childNodes[1]: Comment[10,34] value=" display: inline "
        childNodes[2]: Text[34,39] value="\n    "
        childNodes[3]: Element[39,135] name="p" name[40,41] content[42,131] startTag[39,42] endTag[131,135]
          childNodes: Text[42,131] value="Long Long Long Long Long Long Long Long Long Long Long Long Long Long Long Long Long Long"
        childNodes[4]: Text[135,136] value="\n"
      childNodes[1]: Text[142,143] value="\n"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div>
    <!-- display: inline -->
    <p
    >Long Long Long Long Long Long Long Long Long Long Long Long Long Long Long Long Long Long</p
  >
</div>

```

## prints {"mode":"minify"}: code

```
<div>
    
    <p>Long Long Long Long Long Long Long Long Long Long Long Long Long Long Long Long Long Long</p>
</div>

```

## prints {"mode":"copy"}: code

```
<div>
    <!-- display: inline -->
    <p>Long Long Long Long Long Long Long Long Long Long Long Long Long Long Long Long Long Long</p>
</div>

```
