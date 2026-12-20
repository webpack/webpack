## tokenizes: tokens

```
open[0,4|1,3] open[4,12|5,11] open[12,19|13,18] close[19,24|21,23] open[24,27|25,26] end=27
```

## parses: tree

```
Document[0,27]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,24] name="em" name[1,3] content[4,19] startTag[0,4] endTag[19,24]
        childNodes[0]: Element[4,12] name="select" name[5,11] content[12,12] startTag[4,12]
        childNodes[1]: Element[12,19] name="input" selfClosing name[13,18] content[19,19] startTag[12,19]
      childNodes[1]: Element[24,27] name="x" name[25,26] content[27,27] startTag[24,27]
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag warning[12,19]:unexpected-input-in-select warning[27,27]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<em><select></select><input /></em><x></x>
```

## prints {"mode":"copy"}: code

```
<em><select><input></em><x>
```

## prints {"mode":"minify"}: code

```
<em><select></select><input></em><x></x>
```
