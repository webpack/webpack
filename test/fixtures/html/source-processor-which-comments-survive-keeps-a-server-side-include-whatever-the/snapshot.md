## tokenizes: tokens

```
open[0,5|1,4] comment[5,22|9,19|5,9]<!-- close[22,28|24,27] end=28
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,28] name="div" name[1,4] content[5,22] startTag[0,5] endTag[22,28]
        childNodes: Comment[5,22] value="#include a"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<div><!--#include a--></div>
```

## prints {"mode":"minify","transforms":{"comments":false}}: code

```
<div><!--#include a--></div>
```

## prints {"mode":"minify","transforms":{"comments":"some"}}: code

```
<div><!--#include a--></div>
```

## prints {"mode":"minify","transforms":{"comments":"nothing-matches"}}: code

```
<div><!--#include a--></div>
```
