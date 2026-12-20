## tokenizes: tokens

```
open[0,3|1,2] text[3,4] comment[4,11|6,11|4,6]<! end=11
```

## parses: tree

```
Document[0,11]
  childNodes: Element[0,11] name="r" name[1,2] content[3,11] startTag[0,3]
    childNodes[0]: Text[3,4] value="a"
    childNodes[1]: Comment[4,11] value="FOO b"
```

## prints {"mode":"beautify"}: code

```
<r>a<!FOO b></r>
```

## prints {"mode":"minify"}: code

```
<r>a</r>
```

## prints {"mode":"copy"}: code

```
<r>a<!FOO b
```
