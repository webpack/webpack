## tokenizes: tokens

```
open[0,3|1,2] text[3,4] open[4,7|5,6] text[7,8] open[8,11|9,10] text[11,12] end=12
```

## parses: tree

```
Document[0,12]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,7] name="a" name[1,2] content[3,7] startTag[0,3]
        childNodes: Text[3,4] value="1"
      childNodes[1]: Element[4,11] name="a" name[5,6] content[7,11] startTag[4,7]
        childNodes: Text[7,8] value="2"
      childNodes[2]: Element[8,12] name="a" name[9,10] content[11,12] startTag[8,11]
        childNodes: Text[11,12] value="3"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[4,7]:unexpected-start-tag-implies-end-tag warning[8,11]:unexpected-start-tag-implies-end-tag warning[12,12]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<a>1</a><a>2</a><a>3</a>
```

## parses {"options":{"skip":{"text":true}}}: tree

```
Document[0,12]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,7] name="a" name[1,2] content[3,7] startTag[0,3]
      childNodes[1]: Element[4,11] name="a" name[5,6] content[7,11] startTag[4,7]
      childNodes[2]: Element[8,12] name="a" name[9,10] content[11,12] startTag[8,11]
```

## parses {"options":{"skip":{"text":true,"comments":true}}}: tree

```
Document[0,12]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,7] name="a" name[1,2] content[3,7] startTag[0,3]
      childNodes[1]: Element[4,11] name="a" name[5,6] content[7,11] startTag[4,7]
      childNodes[2]: Element[8,12] name="a" name[9,10] content[11,12] startTag[8,11]
```

## parses {"options":{"skip":{"text":true,"doctype":true}}}: tree

```
Document[0,12]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,7] name="a" name[1,2] content[3,7] startTag[0,3]
      childNodes[1]: Element[4,11] name="a" name[5,6] content[7,11] startTag[4,7]
      childNodes[2]: Element[8,12] name="a" name[9,10] content[11,12] startTag[8,11]
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}}}: tree

```
Document[0,12]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,7] name="a" name[1,2] content[3,7] startTag[0,3]
      childNodes[1]: Element[4,11] name="a" name[5,6] content[7,11] startTag[4,7]
      childNodes[2]: Element[8,12] name="a" name[9,10] content[11,12] startTag[8,11]
```

## prints {"mode":"copy"}: code

```
<a>1<a>2<a>3
```
