## tokenizes: tokens

```
open[0,8|1,7] text[8,9] open[9,17|10,16] text[17,18] close[18,27|20,26] text[27,28] close[28,37|30,36] end=37
```

## parses: tree

```
Document[0,37]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,37] name="select" name[1,7] content[8,28] startTag[0,8] endTag[28,37]
        childNodes[0]: Text[8,9] value="x"
        childNodes[1]: Element[9,27] name="option" name[10,16] content[17,18] startTag[9,17] endTag[18,27]
          childNodes: Text[17,18] value="y"
        childNodes[2]: Text[27,28] value="z"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<select>x<option>y</option>z</select>
```

## parses {"options":{"skip":{"text":true}}}: tree

```
Document[0,37]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,37] name="select" name[1,7] content[8,28] startTag[0,8] endTag[28,37]
        childNodes: Element[9,27] name="option" name[10,16] content[17,18] startTag[9,17] endTag[18,27]
```

## parses {"options":{"skip":{"text":true,"comments":true}}}: tree

```
Document[0,37]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,37] name="select" name[1,7] content[8,28] startTag[0,8] endTag[28,37]
        childNodes: Element[9,27] name="option" name[10,16] content[17,18] startTag[9,17] endTag[18,27]
```

## parses {"options":{"skip":{"text":true,"doctype":true}}}: tree

```
Document[0,37]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,37] name="select" name[1,7] content[8,28] startTag[0,8] endTag[28,37]
        childNodes: Element[9,27] name="option" name[10,16] content[17,18] startTag[9,17] endTag[18,27]
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}}}: tree

```
Document[0,37]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,37] name="select" name[1,7] content[8,28] startTag[0,8] endTag[28,37]
        childNodes: Element[9,27] name="option" name[10,16] content[17,18] startTag[9,17] endTag[18,27]
```
