## tokenizes: tokens

```
comment[0,38|4,35|0,4]<!-- text[38,39] end=39
```

## parses: tree

```
Document[0,39]
  childNodes[0]: Comment[0,38] value="[if IE]><a><b></b></a><![endif]"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[39,39]:expected-doctype-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!--[if IE]><a><b></b></a><![endif]-->

```

## prints {"mode":"minify"}: code

```
<!--[if IE]><a><b></b></a><![endif]-->
```

## prints {"mode":"minify","minifyConditionalComments":true,"renderEmbeddedSource":{"name":"answers","options":{"html":"<a<b></b></a>"}}}: code

```
<!--[if IE]><a><b></b></a><![endif]-->
```
