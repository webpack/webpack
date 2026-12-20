## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] import[12,18] .[18,19] name[19,24] ([24,25] string[25,30|26,29]="./x" )[30,31] ,[31,32] import[33,39] .[39,40] name[40,46] ([46,47] string[47,52|48,51]="./y" )[52,53] )[53,54] end=54
```

## parses: tree

```
Program[0,54] sourceType="module"
  body: ExpressionStatement[0,54]
    expression: CallExpression[0,54]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments[0]: ImportExpression[12,31] phase="defer"
        source: Literal[25,30] value="./x" raw="'./x'"
      arguments[1]: ImportExpression[33,53] phase="source"
        source: Literal[47,52] value="./y" raw="'./y'"
```

## prints {"mode":"beautify"}: code

```
console.log(import.defer("./x"), import.source("./y"));
```

## prints {"mode":"minify"}: code

```
console.log(import.defer("./x"),import.source("./y"));
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
console.log(import.defer("./x"),import.source("./y"));
```

## prints {"mode":"copy"}: code

```
console.log(import.defer('./x'), import.source('./y'))
```
