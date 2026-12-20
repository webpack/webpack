## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] num[6,7] ,[7,8] name[8,9] =[9,10] `[10,11] template[11,11] ${[11,13] name[13,14] }[14,15] template[15,15] `[15,16] ;[16,17] name[17,24] .[24,25] name[25,28] ([28,29] name[29,30] )[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body[0]: VariableDeclaration[0,17] kind="var"
    declarations[0]: VariableDeclarator[4,7]
      id: Identifier[4,5] name="x"
      init: Literal[6,7] value=1 raw="1"
    declarations[1]: VariableDeclarator[8,16]
      id: Identifier[8,9] name="a"
      init: TemplateLiteral[10,16]
        quasis[0]: TemplateElement[11,11] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[15,15] value={"raw":"","cooked":""} tail
        expressions: Identifier[13,14] name="x"
  body[1]: ExpressionStatement[17,31]
    expression: CallExpression[17,31]
      callee: MemberExpression[17,28]
        object: Identifier[17,24] name="console"
        property: Identifier[25,28] name="log"
      arguments: Identifier[29,30] name="a"
```

## prints {"mode":"beautify"}: code

```
var x = 1, a = `${x}`;
console.log(a);
```

## prints {"mode":"minify"}: code

```
var x=1,a=`${x}`;console.log(a);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var x=1,a=`${x}`;console.log(a);
```

## prints {"mode":"copy"}: code

```
var x=1,a=`${x}`;console.log(a)
```
