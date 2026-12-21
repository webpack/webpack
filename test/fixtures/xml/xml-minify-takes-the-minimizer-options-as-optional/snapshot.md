## tokenizes: tokens

```
open[0,6|1,4] close[6,12|8,11] end=12
```

## parses: tree

```
Document[0,12]
  childNodes: Element[0,12] name="svg" name[1,4] content[6,6] startTag[0,6] endTag[6,12]
```

## prints {"mode":"beautify"}: code

```
<svg ></svg>
```

## prints {"mode":"minify"}: code

```
<svg/>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"a.svg"}}: code

```
<svg/>
```

## prints {"print":"xmlMinify"}: code

```
<svg/>
```
