## tokenizes: tokens

```
import[0,6] name[7,8] name[9,13] string[14,17|15,16]="b" ;[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ImportDeclaration[0,18]
    specifiers: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="a"
    source: Literal[14,17] value="b" raw="\"b\""
```

## prints {"mode":"beautify"}: code

```
import a from "b";
```

## prints {"mode":"minify"}: code

```
import a from"b";
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ImportDeclaration"],"exit":false,"at":[{"type":"ImportDeclaration","do":"setText","args":[{"Part":"phase"},"now"]}]}}: code

```
import a from"b";
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ImportDeclaration"],"exit":false,"at":[{"type":"ImportDeclaration","do":"setText","args":[{"Part":"phase"},"now"]}]}}: visits

```
ImportDeclaration[0,18] !setText: javascript syntax: an ImportDeclaration's phase cannot be "now": a phase is defer or source
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ImportDeclaration"],"exit":false,"at":[{"type":"ImportDeclaration","do":"setText","args":[{"Part":"phase"},"defer"]}]}}: code

```
import a from"b";
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ImportDeclaration"],"exit":false,"at":[{"type":"ImportDeclaration","do":"setText","args":[{"Part":"phase"},"defer"]}]}}: visits

```
ImportDeclaration[0,18] !setText: javascript syntax: an ImportDeclaration's phase cannot be "defer": a deferred import imports a namespace alone
```
