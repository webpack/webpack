## tokenizes: tokens

```
export[0,6] function[7,15] name[16,19] ([20,21] )[21,22] {[23,24] }[24,25] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ExportNamedDeclaration[0,25]
    declaration: FunctionDeclaration[7,25]
      id: Identifier[16,19] name="foo"
      body: BlockStatement[23,25]
```

## prints {"mode":"beautify"}: code

```
export function foo() {}
```

## prints {"mode":"minify"}: code

```
export function foo(){}
```

## prints {"mode":"copy"}: code

```
export function foo () {}

```
