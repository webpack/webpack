## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] comment[15,25|19,22|15,19]<!-- open[25,28|26,27] text[28,29] close[29,33|31,32] warning[33,42]:cdata-in-html-content comment[33,48|35,47|33,35]<! text[48,49] end=49
```

## parses: tree

```
Document[0,49]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Comment[15,25] value=" c "
  childNodes[2]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[25,33] name="a" name[26,27] content[28,29] startTag[25,28] endTag[29,33]
        childNodes: Text[28,29] value="x"
      childNodes[1]: Comment[33,48] value="[CDATA[ y ]]"
      childNodes[2]: Text[48,49] value="z"
```

## parses: errors

```
warning[33,42]:cdata-in-html-content
```

## prints {"mode":"beautify"}: code

```
<!doctype html><!-- c --><a>x</a><![CDATA[ y ]]>z
```

## prints {"mode":"minify"}: code

```
<!doctype html><a>x</a>z
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><!-- c --><a>x</a><![CDATA[ y ]]>z
```
