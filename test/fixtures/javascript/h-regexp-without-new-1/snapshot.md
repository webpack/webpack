## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] new[8,11] name[12,18] ([18,19] string[19,22|20,21]="a" +/-[23,24] string[25,28|26,27]="b" +/-[29,30] `[31,32] template[32,33] ${[33,35] name[35,36] }[36,37] template[37,37] `[37,38] ,[38,39] string[40,43|41,42]="g" )[43,44] ;[44,45] var[46,49] name[50,51] =[52,53] new[54,57] name[58,64] ([64,65] string[65,68|66,67]="^" +/-[69,70] name[71,72] )[72,73] ;[73,74] name[75,76] ([76,77] name[77,78] ,[78,79] name[80,81] )[81,82] ;[82,83] end=84
```

## parses: tree

```
Program[0,84] sourceType="module"
  body[0]: VariableDeclaration[0,45] kind="var"
    declarations: VariableDeclarator[4,44]
      id: Identifier[4,5] name="r"
      init: NewExpression[8,44]
        callee: Identifier[12,18] name="RegExp"
        arguments[0]: BinaryExpression[19,38] operator="+"
          left: BinaryExpression[19,28] operator="+"
            left: Literal[19,22] value="a" raw="\"a\""
            right: Literal[25,28] value="b" raw="\"b\""
          right: TemplateLiteral[31,38]
            quasis[0]: TemplateElement[32,33] value={"raw":"c","cooked":"c"}
            quasis[1]: TemplateElement[37,37] value={"raw":"","cooked":""} tail
            expressions: Identifier[35,36] name="d"
        arguments[1]: Literal[40,43] value="g" raw="\"g\""
  body[1]: VariableDeclaration[46,74] kind="var"
    declarations: VariableDeclarator[50,73]
      id: Identifier[50,51] name="s"
      init: NewExpression[54,73]
        callee: Identifier[58,64] name="RegExp"
        arguments: BinaryExpression[65,72] operator="+"
          left: Literal[65,68] value="^" raw="\"^\""
          right: Identifier[71,72] name="t"
  body[2]: ExpressionStatement[75,83]
    expression: CallExpression[75,82]
      callee: Identifier[75,76] name="f"
      arguments[0]: Identifier[77,78] name="r"
      arguments[1]: Identifier[80,81] name="s"
```

## prints {"mode":"beautify"}: code

```
var r = new RegExp("a" + "b" + `c${d}`, "g");
var s = new RegExp("^" + t);
f(r, s);
```

## prints {"mode":"minify"}: code

```
var r=new RegExp("a"+"b"+`c${d}`,"g");var s=new RegExp("^"+t);f(r,s);
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
var r=RegExp(`abc${d}`,`g`),s=RegExp(`^`+t);f(r,s);
```

## prints {"mode":"copy"}: code

```
var r = new RegExp("a" + "b" + `c${d}`, "g");
var s = new RegExp("^" + t);
f(r, s);

```
