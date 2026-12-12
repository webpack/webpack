## tokenizes: tokens

```
export[0,6] function[7,15] *[15,16] name[17,20] ([20,21] )[21,22] {[23,24] }[24,25] ;[25,26] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body[0]: ExportNamedDeclaration[0,25]
    declaration: FunctionDeclaration[7,25] generator
      id: Identifier[17,20] name="foo"
      body: BlockStatement[23,25]
  body[1]: EmptyStatement[25,26]
```

## prints {"mode":"beautify"}: code

```
export function* foo() {}
```

## prints {"mode":"minify"}: code

```
export function*foo(){}
```

## prints {"mode":"copy"}: code

```
export function* foo() {};

```
