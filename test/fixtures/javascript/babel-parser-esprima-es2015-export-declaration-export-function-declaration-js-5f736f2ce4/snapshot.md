## tokenizes: tokens

```
export[0,6] function[7,15] name[16,19] ([20,21] )[21,22] {[23,24] }[24,25] false[26,31] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body[0]: ExportNamedDeclaration[0,25]
    declaration: FunctionDeclaration[7,25]
      id: Identifier[16,19] name="foo"
      body: BlockStatement[23,25]
  body[1]: ExpressionStatement[26,31]
    expression: Literal[26,31] value=false raw="false"
```

## prints {"mode":"beautify"}: code

```
export function foo() {}
false;
```

## prints {"mode":"minify"}: code

```
export function foo(){}false;
```

## prints {"mode":"copy"}: code

```
export function foo () {} false

```
