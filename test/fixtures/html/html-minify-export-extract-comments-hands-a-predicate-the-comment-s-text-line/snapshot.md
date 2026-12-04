## tokenizes: tokens

```
comment[0,11|4,8|0,4]<!-- text[11,12] open[12,15|13,14] text[15,16] close[16,20|18,19] text[20,22] comment[22,32|26,29|22,26]<!-- open[32,35|33,34] text[35,36] close[36,40|38,39] text[40,41] comment[41,51|45,48|41,45]<!-- text[51,52] end=52
```

## parses: tree

```
Document[0,0]
  childNodes[0]: Comment[0,11] value="! a "
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[12,20] name="p" name[13,14] content[15,16] startTag[12,15] endTag[16,20]
        childNodes: Text[15,16] value="a"
      childNodes[1]: Text[20,22] value="\n\t"
      childNodes[2]: Comment[22,32] value=" b "
      childNodes[3]: Element[32,40] name="p" name[33,34] content[35,36] startTag[32,35] endTag[36,40]
        childNodes: Text[35,36] value="b"
      childNodes[4]: Text[40,41] value=" "
      childNodes[5]: Comment[41,51] value=" c "
      childNodes[6]: Text[51,52] value="\n"
```

## parses: errors

```
warning[12,15]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<p>a</p>
	<p>b</p> 

```

## prints {"print":"htmlMinify","extractComments":{"fixture":"record"},"minimizer":{"extractComments":false,"asset":"a.html"},"check":{"fixture":"handed"}}: code

```
<p>a</p>
	<p>b</p> 

```

## prints {"print":"htmlMinify","extractComments":{"fixture":"record"},"minimizer":{"extractComments":false,"asset":"a.html"},"check":{"fixture":"handed"}}: minimizer

```
{}
```

## prints {"print":"htmlMinify","extractComments":{"fixture":"record"},"minimizer":{"extractComments":false,"asset":"a.html"},"check":{"fixture":"handed"}}: check

```
{"asserted":[[{"value":"! a ","line":1,"col":0},{"value":" b ","line":3,"col":1},{"value":" c ","line":3,"col":20}]]}
```
