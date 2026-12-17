## tokenizes: tokens

```
export[0,6] default[7,14] function[15,23] ([24,25] )[25,26] {[27,28] }[28,29] ([30,31] name[31,34] )[34,35] ;[35,36] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body[0]: ExportDefaultDeclaration[0,29]
    declaration: FunctionDeclaration[15,29]
      body: BlockStatement[27,29]
  body[1]: ExpressionStatement[30,36]
    expression: Identifier[31,34] name="foo"
```

## prints {"mode":"beautify"}: code

```
export default function () {}
foo;
```

## prints {"mode":"minify"}: code

```
export default function(){}foo;
```

## prints {"mode":"copy"}: code

```
export default function () {}
(foo);

```
