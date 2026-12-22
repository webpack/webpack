## tokenizes: tokens

```
export[0,6] {[7,8] default[8,15] }[15,16] name[17,21] string[22,25|23,24]="x" ;[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ExportNamedDeclaration[0,26]
    specifiers: ExportSpecifier[8,15]
      local: Identifier[8,15] name="default"
      exported: Identifier[8,15] name="default"
    source: Literal[22,25] value="x" raw="\"x\""
```

## prints {"mode":"beautify"}: code

```
export { default } from "x";
```

## prints {"mode":"minify"}: code

```
export{default}from"x";
```

## prints {"mode":"copy"}: code

```
export {default} from "x";
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Literal"],"exit":false,"at":[{"type":"Literal","do":"remove"}]}}: code

```
export{default}from"x";
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Literal"],"exit":false,"at":[{"type":"Literal","do":"remove"}]}}: visits

```
Literal[22,25] !remove: javascript syntax: an export with no source exports a binding, not "default"
```
