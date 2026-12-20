## tokenizes: tokens

```
open[0,3|1,2] open[3,10|4,9] text[10,22] close[22,30|24,29] text[30,31] open[31,38|32,37] text[38,50] close[50,58|52,57] text[58,59] open[59,66|60,65] text[66,78] close[78,86|80,85] text[86,87] open[87,94|88,93] text[94,106] close[106,114|108,113] end=114
```

## parses: tree

```
Document[0,114]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,114] name="p" name[1,2] content[3,114] startTag[0,3]
        childNodes[0]: Element[3,30] name="style" name[4,9] content[10,22] startTag[3,10] endTag[22,30]
          childNodes: Text[10,22] value="a{color:red}"
        childNodes[1]: Text[30,31] value=" "
        childNodes[2]: Element[31,58] name="style" name[32,37] content[38,50] startTag[31,38] endTag[50,58]
          childNodes: Text[38,50] value="b{color:red}"
        childNodes[3]: Text[58,59] value="x"
        childNodes[4]: Element[59,86] name="style" name[60,65] content[66,78] startTag[59,66] endTag[78,86]
          childNodes: Text[66,78] value="c{color:red}"
        childNodes[5]: Text[86,87] value="y"
        childNodes[6]: Element[87,114] name="style" name[88,93] content[94,106] startTag[87,94] endTag[106,114]
          childNodes: Text[94,106] value="d{color:red}"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p
  ><style
    >a{color:red}</style
  > <style
    >b{color:red}</style
  >x<style>c{color:red}</style>y<style>d{color:red}</style></p
>
```

## prints {"mode":"minify"}: code

```
<p><style>a{color:red}</style> <style>b{color:red}</style>x<style>c{color:red}</style>y<style>d{color:red}</style>
```

## prints {"mode":"minify","mergeStyles":true,"renderEmbeddedSource":"builtin"}: code

```
<p><style>a,b{color:red}</style> x<style>c{color:red}</style>y<style>d{color:red}</style>
```

## prints {"mode":"copy"}: code

```
<p><style>a{color:red}</style> <style>b{color:red}</style>x<style>c{color:red}</style>y<style>d{color:red}</style>
```
