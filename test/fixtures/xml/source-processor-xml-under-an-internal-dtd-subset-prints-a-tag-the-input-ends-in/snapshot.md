## tokenizes: tokens

```
open[0,3|1,2] error[5,5]:eof-in-tag open[3,5|4,5] end=5
```

## parses: tree

```
Document[0,5]
  childNodes: Element[0,5] name="a" name[1,2] content[3,5] startTag[0,3]
```

## parses: errors

```
error[5,5]:eof-in-tag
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
<a><b
```
