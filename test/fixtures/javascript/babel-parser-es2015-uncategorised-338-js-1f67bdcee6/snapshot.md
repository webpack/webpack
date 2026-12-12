## tokenizes: tokens

```
export[0,6] default[7,14] function[15,23] name[24,27] ([27,28] )[28,29] {[30,31] }[31,32] false[33,38] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body[0]: ExportDefaultDeclaration[0,32]
    declaration: FunctionDeclaration[15,32]
      id: Identifier[24,27] name="foo"
      body: BlockStatement[30,32]
  body[1]: ExpressionStatement[33,38]
    expression: Literal[33,38] value=false raw="false"
```

## prints {"mode":"beautify"}: code

```
export default function foo() {}
false;
```

## prints {"mode":"minify"}: code

```
export default function foo(){}false;
```

## prints {"mode":"copy"}: code

```
export default function foo() {} false
```
