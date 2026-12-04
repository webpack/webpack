## tokenizes: tokens

```
open[0,5|1,4] comment[5,26|9,23|5,9]<!-- comment[26,42|30,39|26,30]<!-- close[42,48|44,47] end=48
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,48] name="div" name[1,4] content[5,42] startTag[0,5] endTag[42,48]
        childNodes[0]: Comment[5,26] value=" @license MIT "
        childNodes[1]: Comment[26,42] value=" chatter "
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<div></div>
```

## prints {"mode":"minify","transforms":{"comments":"some"}}: code

```
<div></div>
```

## prints {"mode":"minify","transforms":{"comments":false}}: code

```
<div></div>
```

## prints {"mode":"minify","transforms":{"comments":true}}: code

```
<div><!-- @license MIT --><!-- chatter --></div>
```

## prints {"mode":"minify","transforms":{"comments":"all"}}: code

```
<div><!-- @license MIT --><!-- chatter --></div>
```

## prints {"mode":"minify","transforms":{"comments":"@license"}}: code

```
<div><!-- @license MIT --></div>
```

## prints {"mode":"minify","transforms":{}}: code

```
<div></div>
```

## prints {"mode":"minify","transforms":{"comments":{"regexp":"^\\s*@license"}}}: code

```
<div><!-- @license MIT --></div>
```

## prints {"mode":"minify","transforms":{"comments":{"fixture":"license"}},"check":{"fixture":"printed"}}: code

```
<div><!-- @license MIT --></div>
```

## prints {"mode":"minify","transforms":{"comments":{"fixture":"license"}},"check":{"fixture":"printed"}}: check

```
{"asserted":["<div><!-- @license MIT --></div>"]}
```
