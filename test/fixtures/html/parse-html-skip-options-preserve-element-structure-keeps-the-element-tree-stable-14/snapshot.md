## tokenizes: tokens

```
comment[0,11|4,8|0,4]<!-- open[11,14|12,13] text[14,15] comment[15,26|19,23|15,19]<!-- close[26,30|28,29] comment[30,41|34,38|30,34]<!-- end=41
```

## parses: tree

```
Document[0,41]
  childNodes[0]: Comment[0,11] value=" c1 "
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[11,30] name="p" name[12,13] content[14,26] startTag[11,14] endTag[26,30]
        childNodes[0]: Text[14,15] value="x"
        childNodes[1]: Comment[15,26] value=" c2 "
      childNodes[1]: Comment[30,41] value=" c3 "
```

## parses: errors

```
warning[11,14]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<!-- c1 --><p>x<!-- c2 --></p><!-- c3 -->
```

## prints {"mode":"minify"}: code

```
<p>x
```

## parses {"options":{"skip":{"text":true}}}: tree

```
Document[0,41]
  childNodes[0]: Comment[0,11] value=" c1 "
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[11,30] name="p" name[12,13] content[14,26] startTag[11,14] endTag[26,30]
        childNodes: Comment[15,26] value=" c2 "
      childNodes[1]: Comment[30,41] value=" c3 "
```

## parses {"options":{"skip":{"comments":true}}}: tree

```
Document[0,41]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[11,30] name="p" name[12,13] content[14,26] startTag[11,14] endTag[26,30]
        childNodes: Text[14,15] value="x"
```

## parses {"options":{"skip":{"text":true,"comments":true}}}: tree

```
Document[0,41]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[11,30] name="p" name[12,13] content[14,26] startTag[11,14] endTag[26,30]
```

## parses {"options":{"skip":{"text":true,"doctype":true}}}: tree

```
Document[0,41]
  childNodes[0]: Comment[0,11] value=" c1 "
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[11,30] name="p" name[12,13] content[14,26] startTag[11,14] endTag[26,30]
        childNodes: Comment[15,26] value=" c2 "
      childNodes[1]: Comment[30,41] value=" c3 "
```

## parses {"options":{"skip":{"comments":true,"doctype":true}}}: tree

```
Document[0,41]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[11,30] name="p" name[12,13] content[14,26] startTag[11,14] endTag[26,30]
        childNodes: Text[14,15] value="x"
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}}}: tree

```
Document[0,41]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[11,30] name="p" name[12,13] content[14,26] startTag[11,14] endTag[26,30]
```
