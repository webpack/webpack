## tokenizes: tokens

```
open[0,5|1,4] comment[5,30|9,27|5,9]<!-- close[30,36|32,35] end=36
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,36] name="div" name[1,4] content[5,30] startTag[0,5] endTag[30,36]
        childNodes: Comment[5,30] value="[if IE]>a<![endif]"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<div><!--[if IE]>a<![endif]--></div>
```

## prints {"mode":"minify","transforms":{"comments":false}}: code

```
<div><!--[if IE]>a<![endif]--></div>
```

## prints {"mode":"minify","transforms":{"comments":"some"}}: code

```
<div><!--[if IE]>a<![endif]--></div>
```

## prints {"mode":"minify","transforms":{"comments":"nothing-matches"}}: code

```
<div><!--[if IE]>a<![endif]--></div>
```
