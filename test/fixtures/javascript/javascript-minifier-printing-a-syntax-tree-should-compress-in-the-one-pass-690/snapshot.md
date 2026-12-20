## tokenizes: tokens

```
name[0,7] [[7,8] string[8,13|9,12]="set" ][13,14] ([14,15] name[15,19] ,[19,20] string[20,26|21,25]="sign" ,[26,27] name[27,28] )[28,29] ;[29,30] name[30,36] [[36,37] string[37,45|38,44]="assign" ][45,46] ([46,47] name[47,53] ,[53,54] name[54,55] )[55,56] ;[56,57] name[57,58] =[58,59] [[59,60] name[60,64] .[64,65] name[65,69] ([69,70] num[70,71] )[71,72] ,[72,73] name[73,79] .[79,80] name[80,85] ([85,86] num[86,87] )[87,88] ][88,89] end=89
```

## parses: tree

```
Program[0,89] sourceType="module"
  body[0]: ExpressionStatement[0,30]
    expression: CallExpression[0,29]
      callee: MemberExpression[0,14] computed
        object: Identifier[0,7] name="Reflect"
        property: Literal[8,13] value="set" raw="\"set\""
      arguments[0]: Identifier[15,19] name="Math"
      arguments[1]: Literal[20,26] value="sign" raw="\"sign\""
      arguments[2]: Identifier[27,28] name="f"
  body[1]: ExpressionStatement[30,57]
    expression: CallExpression[30,56]
      callee: MemberExpression[30,46] computed
        object: Identifier[30,36] name="Object"
        property: Literal[37,45] value="assign" raw="\"assign\""
      arguments[0]: Identifier[47,53] name="Number"
      arguments[1]: Identifier[54,55] name="o"
  body[2]: ExpressionStatement[57,89]
    expression: AssignmentExpression[57,89] operator="="
      left: Identifier[57,58] name="x"
      right: ArrayExpression[59,89]
        elements[0]: CallExpression[60,72]
          callee: MemberExpression[60,69]
            object: Identifier[60,64] name="Math"
            property: Identifier[65,69] name="sign"
          arguments: Literal[70,71] value=1 raw="1"
        elements[1]: CallExpression[73,88]
          callee: MemberExpression[73,85]
            object: Identifier[73,79] name="Number"
            property: Identifier[80,85] name="isNaN"
          arguments: Literal[86,87] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
Reflect["set"](Math, "sign", f);
Object["assign"](Number, o);
x = [Math.sign(1), Number.isNaN(1)];
```

## prints {"mode":"minify"}: code

```
Reflect["set"](Math,"sign",f);Object["assign"](Number,o);x=[Math.sign(1),Number.isNaN(1)];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
Reflect.set(Math,"sign",f),Object.assign(Number,o),x=[Math.sign(1),Number.isNaN(1)];
```

## prints {"mode":"copy"}: code

```
Reflect["set"](Math,"sign",f);Object["assign"](Number,o);x=[Math.sign(1),Number.isNaN(1)]
```
