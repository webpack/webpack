## tokenizes: tokens

```
open[0,3|1,2] comment[3,12|7,12|3,7]<!-- end=12
```

## parses: tree

```
Document[0,12]
  childNodes: Element[0,12] name="r" name[1,2] content[3,12] startTag[0,3]
    childNodes: Comment[3,12] value=" open"
```

## prints {"mode":"beautify"}: code

```
<r><!-- open--></r>
```

## prints {"mode":"minify"}: code

```
<r/>
```

## prints {"mode":"copy"}: code

```
<r><!-- open
```
