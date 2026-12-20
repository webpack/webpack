## tokenizes: tokens

```
export[0,6] default[7,14] name[15,20] function[21,29] name[30,33] ([33,34] )[34,35] {[36,37] }[37,38] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body[0]: ExportDefaultDeclaration[0,20]
    declaration: Identifier[15,20] name="async"
  body[1]: FunctionDeclaration[21,38]
    id: Identifier[30,33] name="bar"
    body: BlockStatement[36,38]
```

## prints {"mode":"beautify"}: code

```
export default async;
function bar() {}
```

## prints {"mode":"minify"}: code

```
export default async;function bar(){}
```

## prints {"mode":"copy"}: code

```
export default async
function bar() {}

```
