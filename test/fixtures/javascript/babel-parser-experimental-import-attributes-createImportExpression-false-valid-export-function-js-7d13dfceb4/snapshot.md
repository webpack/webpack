## tokenizes: tokens

```
export[0,6] function[7,15] name[16,19] ([19,20] )[20,21] {[22,23] }[23,24] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ExportNamedDeclaration[0,24]
    declaration: FunctionDeclaration[7,24]
      id: Identifier[16,19] name="foo"
      body: BlockStatement[22,24]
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
export function foo() {}

```
