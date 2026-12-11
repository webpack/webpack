## tokenizes: tokens

```
open[0,4|1,3] open[4,8|5,7] text[8,9] close[9,14|11,13] comment[14,25|18,22|14,18]<!-- open[25,29|26,28] text[29,30] close[30,35|32,34] close[35,40|37,39] end=40
```

## parses: tree

```
Document[0,40]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,40] name="ul" name[1,3] content[4,35] startTag[0,4] endTag[35,40]
        childNodes[0]: Element[4,14] name="li" name[5,7] content[8,9] startTag[4,8] endTag[9,14]
          childNodes: Text[8,9] value="a"
        childNodes[1]: Comment[14,25] value="keep"
        childNodes[2]: Element[25,35] name="li" name[26,28] content[29,30] startTag[25,29] endTag[30,35]
          childNodes: Text[29,30] value="b"
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<ul><li>a</li><!--keep--><li>b</li></ul>
```

## prints {"mode":"minify"}: code

```
<ul><li>a<li>b</ul>
```

## prints {"mode":"minify","transforms":{"comments":"keep"}}: code

```
<ul><li>a</li><!--keep--><li>b</ul>
```
