## tokenizes: tokens

```
open[0,7|1,6] text[7,44] close[44,52|46,51] end=52
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,52] name="style" name[1,6] content[7,44] startTag[0,7] endTag[44,52]
        childNodes: Text[7,44] value="__WEBPACK_HTML_INLINE__30__css__END__"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<style>__WEBPACK_HTML_INLINE__30__css__END__</style>
```

## prints {"print":"htmlMinify","renderEmbeddedSource":"decline"}: code

```
<style>__WEBPACK_HTML_INLINE__30__css__END__</style>
```

## prints {"print":"htmlMinify","renderEmbeddedSource":"offers"}: code

```
<style>__WEBPACK_HTML_INLINE__30__css__END__</style>
```
