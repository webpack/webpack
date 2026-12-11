## tokenizes: tokens

```
open[0,8|1,7] open[8,16|9,15] close[16,25|18,24] open[25,33|26,32] text[33,34] close[34,43|36,42] close[43,52|45,51] end=52
```

## parses: tree

```
Document[0,52]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,52] name="select" name[1,7] content[8,43] startTag[0,8] endTag[43,52]
        childNodes[0]: Element[8,25] name="option" name[9,15] content[16,16] startTag[8,16] endTag[16,25]
        childNodes[1]: Element[25,43] name="option" name[26,32] content[33,34] startTag[25,33] endTag[34,43]
          childNodes: Text[33,34] value="a"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<select><option></option><option>a</option></select>
```

## prints {"mode":"minify"}: code

```
<select><option><option>a</select>
```

## prints {"mode":"minify","removeEmptyElements":true}: code

```
<select><option><option>a</select>
```
