## tokenizes: tokens

```
export[0,6] {[7,8] name[9,10] }[11,12] name[13,15] ([15,16] num[16,17] )[17,18] ;[18,19] var[20,23] name[24,25] ;[25,26] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body[0]: ExportNamedDeclaration[0,12]
    specifiers: ExportSpecifier[9,10]
      local: Identifier[9,10] name="a"
      exported: Identifier[9,10] name="a"
  body[1]: ExpressionStatement[13,19]
    expression: CallExpression[13,18]
      callee: Identifier[13,15] name="as"
      arguments: Literal[16,17] value=1 raw="1"
  body[2]: VariableDeclaration[20,26] kind="var"
    declarations: VariableDeclarator[24,25]
      id: Identifier[24,25] name="a"
```

## prints {"mode":"beautify"}: code

```
export { a };
as(1);
var a;
```

## prints {"mode":"minify"}: code

```
export{a};as(1);var a;
```

## prints {"mode":"copy"}: code

```
export { a }
as(1);
var a;

```
