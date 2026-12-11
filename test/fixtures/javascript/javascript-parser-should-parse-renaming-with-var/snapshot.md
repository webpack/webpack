## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] name[12,15] ;[15,16] name[21,24] ([24,25] string[25,31|26,30]="test" )[31,32] ;[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="const"
    declarations: VariableDeclarator[6,15]
      id: Identifier[6,9] name="xyz"
      init: Identifier[12,15] name="abc"
  body[1]: ExpressionStatement[21,33]
    expression: CallExpression[21,32]
      callee: Identifier[21,24] name="xyz"
      arguments: Literal[25,31] value="test" raw="\"test\""
```

## prints {"mode":"beautify"}: code

```
const xyz = abc;
xyz("test");
```

## prints {"mode":"minify"}: code

```
const xyz=abc;xyz("test");
```

## prints {"mode":"copy"}: code

```
const xyz = abc;
				xyz("test");
```
