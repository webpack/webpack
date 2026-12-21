## tokenizes: tokens

```
export[0,6] {[7,8] name[8,9] name[10,12] name[13,14] }[14,15] name[16,20] string[21,24|22,23]="x" ;[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ExportNamedDeclaration[0,25]
    specifiers: ExportSpecifier[8,14]
      local: Identifier[8,9] name="a"
      exported: Identifier[13,14] name="b"
    source: Literal[21,24] value="x" raw="\"x\""
```

## prints {"mode":"beautify"}: code

```
export { a as b } from "x";
```

## prints {"mode":"minify"}: code

```
export{a as b}from"x";
```

## prints {"mode":"copy"}: code

```
export {a as b} from "x";
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","name":"a","do":"setName","args":["default"]}]}}: code

```
export{default as b}from"x";
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","name":"a","do":"setName","args":["default"]}]}}: visits

```
Identifier[8,9] !setName
Identifier[13,14]
```
