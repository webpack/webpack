## tokenizes: tokens

```
export[0,6] name[7,12] function[13,21] name[22,25] ([25,26] )[26,27] {[28,29] }[29,30] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: ExportNamedDeclaration[0,30]
    declaration: FunctionDeclaration[7,30] async
      id: Identifier[22,25] name="foo"
      body: BlockStatement[28,30]
```

## prints {"mode":"beautify"}: code

```
export async function foo() {}
```

## prints {"mode":"minify"}: code

```
export async function foo(){}
```

## prints {"mode":"copy"}: code

```
export async function foo() {}

```
