## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] num[13,14] ,[14,15] name[17,20] =[21,22] {[23,24] name[25,29] }[30,31] ;[31,32] const[33,38] name[39,43] =[44,45] !/~[46,47] num[47,48] ,[48,49] name[51,54] =[55,56] {[57,58] name[59,60] :[60,61] name[62,66] }[67,68] ;[68,69] var[70,73] name[74,81] ;[81,82] ([83,84] {[84,85] name[86,87] :[87,88] name[89,96] }[97,98] =[99,100] name[101,104] )[104,105] ;[105,106] name[107,114] .[114,115] name[115,118] ([118,119] name[119,122] .[122,123] name[123,127] ,[127,128] name[129,132] .[132,133] name[133,134] ,[134,135] name[136,143] )[143,144] ;[144,145] end=146
```

## parses: tree

```
Program[0,146] sourceType="module"
  body[0]: VariableDeclaration[0,32] kind="const"
    declarations[0]: VariableDeclarator[6,14]
      id: Identifier[6,10] name="name"
      init: Literal[13,14] value=1 raw="1"
    declarations[1]: VariableDeclarator[17,31]
      id: Identifier[17,20] name="foo"
      init: ObjectExpression[23,31]
        properties: Property[25,29] shorthand kind="init"
          key: Identifier[25,29] name="name"
          value: Identifier[25,29] name="name"
  body[1]: VariableDeclaration[33,69] kind="const"
    declarations[0]: VariableDeclarator[39,48]
      id: Identifier[39,43] name="flag"
      init: UnaryExpression[46,48] prefix operator="!"
        argument: Literal[47,48] value=0 raw="0"
    declarations[1]: VariableDeclarator[51,68]
      id: Identifier[51,54] name="bar"
      init: ObjectExpression[57,68]
        properties: Property[59,66] kind="init"
          key: Identifier[59,60] name="a"
          value: Identifier[62,66] name="flag"
  body[2]: VariableDeclaration[70,82] kind="var"
    declarations: VariableDeclarator[74,81]
      id: Identifier[74,81] name="pattern"
  body[3]: ExpressionStatement[83,106]
    expression: AssignmentExpression[84,104] operator="="
      left: ObjectPattern[84,98]
        properties: Property[86,96] kind="init"
          key: Identifier[86,87] name="a"
          value: Identifier[89,96] name="pattern"
      right: Identifier[101,104] name="bar"
  body[4]: ExpressionStatement[107,145]
    expression: CallExpression[107,144]
      callee: MemberExpression[107,118]
        object: Identifier[107,114] name="console"
        property: Identifier[115,118] name="log"
      arguments[0]: MemberExpression[119,127]
        object: Identifier[119,122] name="foo"
        property: Identifier[123,127] name="name"
      arguments[1]: MemberExpression[129,134]
        object: Identifier[129,132] name="bar"
        property: Identifier[133,134] name="a"
      arguments[2]: Identifier[136,143] name="pattern"
```

## prints {"mode":"beautify"}: code

```
const name = 1, foo = { name: name };
const flag = !0, bar = { a: flag };
var pattern;
({ a: pattern } = bar);
console.log(foo.name, bar.a, pattern);
```

## prints {"mode":"minify"}: code

```
const name=1,foo={name:name};const flag=!0,bar={a:flag};var pattern;({a:pattern}=bar);console.log(foo.name,bar.a,pattern);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const name=1,foo={name:1},flag=!0,bar={a:!0};var pattern;({a:pattern}=bar),console.log(foo.name,bar.a,pattern);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
const name=1,foo={name:1},flag=!0,bar={a:!0};var pattern;({a:pattern}=bar),console.log(foo.name,bar.a,pattern);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
let bar={a:!0};var pattern;({a:pattern}=bar),console.log(1,bar.a,pattern);
```

## prints {"mode":"copy"}: code

```
const name = 1,
	foo = { name };
const flag = !0,
	bar = { a: flag };
var pattern;
({ a: pattern } = bar);
console.log(foo.name, bar.a, pattern);

```
