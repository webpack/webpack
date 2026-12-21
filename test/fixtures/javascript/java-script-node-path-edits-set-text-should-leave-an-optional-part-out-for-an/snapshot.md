## tokenizes: tokens

```
import[0,6] name[7,12] *[13,14] name[15,17] name[18,19] name[20,24] string[25,28|26,27]="b" ;[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: ImportDeclaration[0,29] phase="defer"
    specifiers: ImportNamespaceSpecifier[13,19]
      local: Identifier[18,19] name="a"
    source: Literal[25,28] value="b" raw="\"b\""
```

## prints {"mode":"beautify"}: code

```
import defer * as a from "b";
```

## prints {"mode":"minify"}: code

```
import defer*as a from"b";
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ImportDeclaration"],"exit":false,"at":[{"type":"ImportDeclaration","do":"setText","args":[{"Part":"phase"},""]}]}}: code

```
import*as a from"b";
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ImportDeclaration"],"exit":false,"at":[{"type":"ImportDeclaration","do":"setText","args":[{"Part":"phase"},""]}]}}: visits

```
ImportDeclaration[0,29] !setText
```
