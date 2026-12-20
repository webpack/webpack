## tokenizes: tokens

```
open[0,7|1,6] text[7,19] close[19,27|21,26] open[27,34|28,33] text[34,83] close[83,91|85,90] end=91
```

## parses: tree

```
Document[0,91]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,27] name="style" name[1,6] content[7,19] startTag[0,7] endTag[19,27]
        childNodes: Text[7,19] value="a{color:red}"
      childNodes[1]: Element[27,91] name="style" name[28,33] content[34,83] startTag[27,34] endTag[83,91]
        childNodes: Text[34,83] value="@\\69 \\6d \\70 \\6f \\72 \\74  url(x.css);p{color:red}"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style
  >a{color:red}</style
><style>@\69 \6d \70 \6f \72 \74  url(x.css);p{color:red}</style>
```

## prints {"mode":"minify"}: code

```
<style>a{color:red}</style><style>@\69 \6d \70 \6f \72 \74  url(x.css);p{color:red}</style>
```

## prints {"mode":"minify","mergeStyles":true}: code

```
<style>a{color:red}</style><style>@\69 \6d \70 \6f \72 \74  url(x.css);p{color:red}</style>
```

## prints {"mode":"copy"}: code

```
<style>a{color:red}</style><style>@\69 \6d \70 \6f \72 \74  url(x.css);p{color:red}</style>
```
