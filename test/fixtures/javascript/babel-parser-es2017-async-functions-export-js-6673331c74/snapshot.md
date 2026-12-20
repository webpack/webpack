## tokenizes: tokens

```
export[0,6] name[7,12] function[13,21] name[22,25] ([25,26] )[26,27] {[28,29] }[29,30] export[31,37] default[38,45] name[46,51] function[52,60] name[61,64] ([64,65] )[65,66] {[67,68] }[68,69] end=70
```

## parses: tree

```
Program[0,70] sourceType="module"
  body[0]: ExportNamedDeclaration[0,30]
    declaration: FunctionDeclaration[7,30] async
      id: Identifier[22,25] name="foo"
      body: BlockStatement[28,30]
  body[1]: ExportDefaultDeclaration[31,69]
    declaration: FunctionDeclaration[46,69] async
      id: Identifier[61,64] name="bar"
      body: BlockStatement[67,69]
```

## prints {"mode":"beautify"}: code

```
export async function foo() {}
export default async function bar() {}
```

## prints {"mode":"minify"}: code

```
export async function foo(){}export default async function bar(){}
```

## prints {"mode":"copy"}: code

```
export async function foo() {}
export default async function bar() {}

```
