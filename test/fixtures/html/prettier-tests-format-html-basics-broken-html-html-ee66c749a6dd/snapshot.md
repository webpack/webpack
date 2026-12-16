## tokenizes: tokens

```
comment[0,83|4,80|0,4]<!-- text[83,84] open[84,89|85,88] open[89,95|90,94] warning[100,101]:invalid-first-character-of-tag-name text[95,144] end=144
```

## parses: tree

```
Document[0,144]
  childNodes[0]: Comment[0,83] value=" \n#7241, \nreproduction:\ntwo different element,\nlinebreak\n`<`\nextra space(s)\n"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[84,144] name="div" name[85,88] content[89,144] startTag[84,89]
        childNodes: Element[89,144] name="span" name[90,94] content[95,144] startTag[89,95]
          childNodes: Text[95,144] value="\n\n\n\n<                                           \n"
```

## parses: errors

```
warning[84,89]:expected-doctype-but-got-start-tag warning[100,101]:invalid-first-character-of-tag-name warning[144,144]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!-- 
#7241, 
reproduction:
two different element,
linebreak
`<`
extra space(s)
-->
<div><span>



<                                           
</span></div>
```

## prints {"mode":"copy"}: code

```
<!-- 
#7241, 
reproduction:
two different element,
linebreak
`<`
extra space(s)
-->
<div><span>



<                                           

```

## prints {"mode":"minify"}: code

```
<!-- 
#7241, 
reproduction:
two different element,
linebreak
`<`
extra space(s)
--><div><span>



<                                           
</span></div>
```
