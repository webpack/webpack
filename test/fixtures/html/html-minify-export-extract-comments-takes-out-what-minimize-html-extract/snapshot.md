## tokenizes: tokens

```
comment[0,13|4,10|0,4]<!-- open[13,16|14,15] text[16,17] close[17,21|19,20] comment[21,35|25,32|21,25]<!-- comment[35,56|39,53|35,39]<!-- comment[56,69|60,66|56,60]<!-- comment[69,101|73,98|69,73]<!-- comment[101,127|105,124|101,105]<!-- end=127
```

## parses: tree

```
Document[0,0]
  childNodes[0]: Comment[0,13] value="! one "
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[13,21] name="p" name[14,15] content[16,17] startTag[13,16] endTag[17,21]
        childNodes: Text[16,17] value="a"
      childNodes[1]: Comment[21,35] value=" plain "
      childNodes[2]: Comment[35,56] value=" @license two "
      childNodes[3]: Comment[56,69] value="! one "
      childNodes[4]: Comment[69,101] value="[if IE]><b>x</b><![endif]"
      childNodes[5]: Comment[101,127] value="#include virtual=x "
```

## parses: errors

```
warning[13,16]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<p>a</p><!--[if IE]><b>x</b><![endif]--><!--#include virtual=x -->
```

## prints {"print":"htmlMinify"}: code

```
<p>a</p><!--[if IE]><b>x</b><![endif]--><!--#include virtual=x -->
```

## prints {"print":"htmlMinify","minimizer":{"extractComments":false,"asset":"a.html"},"extractComments":true}: code

```
<p>a</p><!--[if IE]><b>x</b><![endif]--><!--#include virtual=x -->
```

## prints {"print":"htmlMinify","minimizer":{"extractComments":false,"asset":"a.html"},"extractComments":true}: minimizer

```
{"extractedComments":["<!--! one -->","<!-- @license two -->"]}
```

## prints {"print":"htmlMinify","minimizer":{"extractComments":false,"asset":"a.html"},"extractComments":"some"}: code

```
<p>a</p><!--[if IE]><b>x</b><![endif]--><!--#include virtual=x -->
```

## prints {"print":"htmlMinify","minimizer":{"extractComments":false,"asset":"a.html"},"extractComments":"some"}: minimizer

```
{"extractedComments":["<!--! one -->","<!-- @license two -->"]}
```

## prints {"print":"htmlMinify","minimizer":{"extractComments":false,"asset":"a.html"},"extractComments":"all"}: code

```
<p>a</p><!--[if IE]><b>x</b><![endif]--><!--#include virtual=x -->
```

## prints {"print":"htmlMinify","minimizer":{"extractComments":false,"asset":"a.html"},"extractComments":"all"}: minimizer

```
{"extractedComments":["<!--! one -->","<!-- plain -->","<!-- @license two -->"]}
```

## prints {"print":"htmlMinify","minimizer":{"extractComments":false,"asset":"a.html"},"extractComments":{"regexp":"license"}}: code

```
<p>a</p><!--[if IE]><b>x</b><![endif]--><!--#include virtual=x -->
```

## prints {"print":"htmlMinify","minimizer":{"extractComments":false,"asset":"a.html"},"extractComments":{"regexp":"license"}}: minimizer

```
{"extractedComments":["<!-- @license two -->"]}
```

## prints {"print":"htmlMinify","minimizer":{"extractComments":false,"asset":"a.html"},"extractComments":"^!"}: code

```
<p>a</p><!--[if IE]><b>x</b><![endif]--><!--#include virtual=x -->
```

## prints {"print":"htmlMinify","minimizer":{"extractComments":false,"asset":"a.html"},"extractComments":"^!"}: minimizer

```
{"extractedComments":["<!--! one -->"]}
```

## prints {"print":"htmlMinify","minimizer":{"extractComments":{"condition":{"regexp":"license"}},"asset":"a.html"}}: code

```
<p>a</p><!--[if IE]><b>x</b><![endif]--><!--#include virtual=x -->
```

## prints {"print":"htmlMinify","minimizer":{"extractComments":{"condition":{"regexp":"license"}},"asset":"a.html"}}: minimizer

```
{"extractedComments":["<!-- @license two -->"]}
```

## prints {"print":"htmlMinify","minimizer":{"extractComments":true,"asset":"a.html"},"comments":"plain"}: code

```
<p>a</p><!-- plain --><!--[if IE]><b>x</b><![endif]--><!--#include virtual=x -->
```

## prints {"print":"htmlMinify","minimizer":{"extractComments":true,"asset":"a.html"},"comments":"plain"}: minimizer

```
{"extractedComments":["<!--! one -->","<!-- @license two -->"]}
```

## prints {"print":"htmlMinify","minimizer":{"extractComments":false,"asset":"a.html"}}: code

```
<p>a</p><!--[if IE]><b>x</b><![endif]--><!--#include virtual=x -->
```

## prints {"print":"htmlMinify","minimizer":{"extractComments":false,"asset":"a.html"}}: minimizer

```
{}
```

## prints {"print":"htmlMinify","minimizer":{"extractComments":true,"asset":"a.html"},"extractComments":false}: code

```
<p>a</p><!--[if IE]><b>x</b><![endif]--><!--#include virtual=x -->
```

## prints {"print":"htmlMinify","minimizer":{"extractComments":true,"asset":"a.html"},"extractComments":false}: minimizer

```
{}
```

## prints {"print":"htmlMinify","extractComments":{"fixture":"one"},"minimizer":{"extractComments":false,"asset":"a.html"},"check":{"fixture":"taken"}}: code

```
<p>a</p><!--[if IE]><b>x</b><![endif]--><!--#include virtual=x -->
```

## prints {"print":"htmlMinify","extractComments":{"fixture":"one"},"minimizer":{"extractComments":false,"asset":"a.html"},"check":{"fixture":"taken"}}: minimizer

```
{"extractedComments":["<!--! one -->"]}
```

## prints {"print":"htmlMinify","extractComments":{"fixture":"one"},"minimizer":{"extractComments":false,"asset":"a.html"},"check":{"fixture":"taken"}}: check

```
{"asserted":[{"code":"<p>a</p><!--[if IE]><b>x</b><![endif]--><!--#include virtual=x -->","extractedComments":["<!--! one -->"]}]}
```
