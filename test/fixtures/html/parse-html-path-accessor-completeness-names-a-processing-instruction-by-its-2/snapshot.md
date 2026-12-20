## tokenizes: tokens

```
warning[2,3]:invalid-first-character-of-processing-instruction-target comment[0,6|1,5|0,1]< open[6,10|7,8|8,9]/ end=10
```

## parses: tree

```
Document[0,10]
  childNodes[0]: Comment[0,6] value="? y?"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[6,10] name="r" name[7,8] content[10,10] startTag[6,10]
```

## parses: errors

```
warning[2,3]:invalid-first-character-of-processing-instruction-target warning[6,10]:expected-doctype-but-got-start-tag warning[6,10]:non-void-html-element-start-tag-with-trailing-solidus warning[10,10]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<? y?><r /></r>
```

## prints {"mode":"minify"}: code

```
<? y?><r></r>
```

## parses {"options":{"xml":true}}: tree

```
Document[0,10]
  childNodes[0]: ProcessingInstruction[0,6] value="y"
  childNodes[1]: Element[6,10] name="r" selfClosing name[7,8] content[10,10] startTag[6,10]
```

## prints {"mode":"copy"}: code

```
<? y?><r/>
```
