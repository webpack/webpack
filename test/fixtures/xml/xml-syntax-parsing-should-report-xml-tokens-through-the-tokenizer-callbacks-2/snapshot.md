## tokenizes: tokens

```
open[0,3|1,2] end=3
```

## parses: tree

```
Document[0,3]
  childNodes: Element[0,3] name="a" name[1,2] content[3,3] startTag[0,3]
```

## prints {"mode":"beautify"}: code

```
<a></a>
```

## prints {"mode":"minify"}: code

```
<a/>
```

## prints {"mode":"copy"}: code

```
<a>
```
