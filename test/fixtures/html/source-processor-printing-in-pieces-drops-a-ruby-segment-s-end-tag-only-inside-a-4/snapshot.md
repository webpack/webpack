## tokenizes: tokens

```
open[0,6|1,5] open[6,16|7,15] open[16,20|17,19] text[20,21] close[21,26|23,25] open[26,30|27,29] text[30,31] close[31,36|33,35] close[36,47|38,46] close[47,54|49,53] end=54
```

## parses: tree

```
Document[0,54]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,54] name="ruby" name[1,5] content[6,47] startTag[0,6] endTag[47,54]
        childNodes: Element[6,47] name="template" name[7,15] content[16,36] startTag[6,16] endTag[36,47]
          content: DocumentFragment[0,0]
            childNodes[0]: Element[16,26] name="rt" name[17,19] content[20,21] startTag[16,20] endTag[21,26]
              childNodes: Text[20,21] value="a"
            childNodes[1]: Element[26,36] name="rt" name[27,29] content[30,31] startTag[26,30] endTag[31,36]
              childNodes: Text[30,31] value="b"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[16,20]:unexpected-start-tag warning[26,30]:unexpected-start-tag
```

## prints {"mode":"beautify"}: code

```
<ruby><template><rt>a</rt><rt>b</rt></template></ruby>
```

## prints {"mode":"minify"}: code

```
<ruby><template><rt>a</rt><rt>b</template></ruby>
```
