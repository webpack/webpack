## tokenizes: tokens

```
open[0,8|1,7] text[8,32] close[32,41|34,40] open[41,48|42,47] text[48,61] close[61,69|63,68] end=69
```

## parses: tree

```
Document[0,69]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,41] name="script" name[1,7] content[8,32] startTag[0,8] endTag[32,41]
        childNodes: Text[8,32] value="var a = 1 < 2 && '</x>';"
      childNodes[1]: Element[41,69] name="style" name[42,47] content[48,61] startTag[41,48] endTag[61,69]
        childNodes: Text[48,61] value=".a{color:red}"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script>var a = 1 < 2 && '</x>';</script><style>.a{color:red}</style>
```

## parses {"options":{"skip":{"text":true}}}: tree

```
Document[0,69]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,41] name="script" name[1,7] content[8,32] startTag[0,8] endTag[32,41]
      childNodes[1]: Element[41,69] name="style" name[42,47] content[48,61] startTag[41,48] endTag[61,69]
    childNodes[1]: Element[0,0] name="body"
```

## parses {"options":{"skip":{"text":true,"comments":true}}}: tree

```
Document[0,69]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,41] name="script" name[1,7] content[8,32] startTag[0,8] endTag[32,41]
      childNodes[1]: Element[41,69] name="style" name[42,47] content[48,61] startTag[41,48] endTag[61,69]
    childNodes[1]: Element[0,0] name="body"
```

## parses {"options":{"skip":{"text":true,"doctype":true}}}: tree

```
Document[0,69]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,41] name="script" name[1,7] content[8,32] startTag[0,8] endTag[32,41]
      childNodes[1]: Element[41,69] name="style" name[42,47] content[48,61] startTag[41,48] endTag[61,69]
    childNodes[1]: Element[0,0] name="body"
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}}}: tree

```
Document[0,69]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,41] name="script" name[1,7] content[8,32] startTag[0,8] endTag[32,41]
      childNodes[1]: Element[41,69] name="style" name[42,47] content[48,61] startTag[41,48] endTag[61,69]
    childNodes[1]: Element[0,0] name="body"
```
