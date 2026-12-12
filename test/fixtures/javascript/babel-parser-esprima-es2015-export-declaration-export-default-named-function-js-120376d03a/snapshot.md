## tokenizes: tokens

```
export[0,6] default[7,14] function[15,23] name[24,27] ([27,28] )[28,29] {[30,31] }[31,32] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ExportDefaultDeclaration[0,32]
    declaration: FunctionDeclaration[15,32]
      id: Identifier[24,27] name="foo"
      body: BlockStatement[30,32]
```

## prints {"mode":"beautify"}: code

```
export default function foo() {}
```

## prints {"mode":"minify"}: code

```
export default function foo(){}
```

## prints {"mode":"copy"}: code

```
export default function foo() {}

```
