## tokenizes: tokens

```
open[0,3|1,2] comment[3,15|12,15|3,12]<![CDATA[ end=15
```

## parses: tree

```
Document[0,15]
  childNodes: Element[0,15] name="r" name[1,2] content[3,15] startTag[0,3]
    childNodes: Text[3,15] value="a<b"
```

## prints {"xml":true,"mode":"minify"}: code

```
<r>a&lt;b</r>
```

## prints {"xml":true,"mode":"beautify"}: code

```
<r>a&lt;b</r>
```
