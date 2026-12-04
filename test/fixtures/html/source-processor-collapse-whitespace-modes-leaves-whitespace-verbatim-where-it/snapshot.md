## tokenizes: tokens

```
open[0,5|1,4] text[5,14] close[14,20|16,19] end=20
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,20] name="pre" name[1,4] content[5,14] startTag[0,5] endTag[14,20]
        childNodes: Text[5,14] value="  a   b  "
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<pre>  a   b  </pre>
```

## prints {"mode":"minify","collapseWhitespace":"all"}: code

```
<pre>  a   b  </pre>
```

## prints {"mode":"minify","collapseWhitespace":"conservative"}: code

```
<pre>  a   b  </pre>
```

## prints {"mode":"minify","collapseWhitespace":"smart"}: code

```
<pre>  a   b  </pre>
```

## prints {"mode":"minify","collapseWhitespace":true}: code

```
<pre>  a   b  </pre>
```
