## tokenizes: tokens

```
export[0,6] default[7,14] name[15,20] function[21,29] name[30,33] ([33,34] )[34,35] {[36,37] }[37,38] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: ExportDefaultDeclaration[0,38]
    declaration: FunctionDeclaration[15,38] async
      id: Identifier[30,33] name="foo"
      body: BlockStatement[36,38]
```

## prints {"mode":"beautify"}: code

```
export default async function foo() {}
```

## prints {"mode":"minify"}: code

```
export default async function foo(){}
```

## prints {"mode":"copy"}: code

```
export default async function foo() {}

```
