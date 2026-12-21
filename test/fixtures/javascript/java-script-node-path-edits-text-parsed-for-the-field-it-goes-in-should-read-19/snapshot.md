## tokenizes: tokens

```
import[0,6] string[7,10|8,9]="x" ;[10,11] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ImportDeclaration[0,11]
    source: Literal[7,10] value="x" raw="\"x\""
```

## prints {"mode":"beautify"}: code

```
import "x";
```

## prints {"mode":"minify"}: code

```
import"x";
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ImportDeclaration"],"exit":false,"at":[{"type":"ImportDeclaration","do":"insert","args":[{"Field":"specifiers"},"d"]}]}}: code

```
import d from"x";
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ImportDeclaration"],"exit":false,"at":[{"type":"ImportDeclaration","do":"insert","args":[{"Field":"specifiers"},"d"]}]}}: visits

```
ImportDeclaration[0,11] !insert
```
