## tokenizes: tokens

```
open[0,3|1,2] comment[3,8|7,8|3,7]<!-- end=8
```

## parses: tree

```
Document[0,8]
  childNodes: Element[0,8] name="a" name[1,2] content[3,8] startTag[0,3]
    childNodes: Comment[3,8] value=">"
```

## prints {"mode":"beautify"}: code

```
<a><!-->--></a>
```

## prints {"mode":"minify"}: code

```
<a/>
```

## prints {"mode":"copy"}: code

```
<a><!-->
```
