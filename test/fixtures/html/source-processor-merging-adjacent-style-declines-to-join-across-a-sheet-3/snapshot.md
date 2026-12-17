## tokenizes: tokens

```
open[0,7|1,6] text[7,19] close[19,27|21,26] open[27,34|28,33] text[34,91] close[91,99|93,98] end=99
```

## parses: tree

```
Document[0,99]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,27] name="style" name[1,6] content[7,19] startTag[0,7] endTag[19,27]
        childNodes: Text[7,19] value="a{color:red}"
      childNodes[1]: Element[27,99] name="style" name[28,33] content[34,91] startTag[27,34] endTag[91,99]
        childNodes: Text[34,91] value="@\\6e \\61 \\6d \\65 \\73 \\70 \\61 \\63 \\65  url(x);p{color:red}"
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
><style>@\6e \61 \6d \65 \73 \70 \61 \63 \65  url(x);p{color:red}</style>
```

## prints {"mode":"minify"}: code

```
<style>a{color:red}</style><style>@\6e \61 \6d \65 \73 \70 \61 \63 \65  url(x);p{color:red}</style>
```

## prints {"mode":"minify","mergeStyles":true}: code

```
<style>a{color:red}</style><style>@\6e \61 \6d \65 \73 \70 \61 \63 \65  url(x);p{color:red}</style>
```

## prints {"mode":"copy"}: code

```
<style>a{color:red}</style><style>@\6e \61 \6d \65 \73 \70 \61 \63 \65  url(x);p{color:red}</style>
```
