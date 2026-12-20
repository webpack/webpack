## tokenizes: tokens

```
open[0,6|1,5] text[6,42] close[42,49|44,48] end=49
```

## parses: tree

```
Document[0,49]
  childNodes: Element[0,49] name="root" name[1,5] content[6,42] startTag[0,6] endTag[42,49]
    childNodes: Text[6,42] value="<>&\"'AB"
```

## prints {"mode":"beautify"}: code

```
<root>&lt;&gt;&amp;&quot;&apos;&#65;&#x42;</root>
```

## prints {"mode":"minify"}: code

```
<root>&lt;&gt;&amp;"'AB</root>
```
