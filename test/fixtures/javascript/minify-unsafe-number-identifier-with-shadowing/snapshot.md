## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] num[6,7] ;[7,8] with[8,12] ([12,13] {[13,14] name[14,20] :[20,21] name[21,22] =>[22,24] string[24,31|25,30]="with:" +/-[31,32] name[32,33] }[33,34] )[34,35] name[35,42] .[42,43] name[43,46] ([46,47] name[47,53] ([53,54] name[54,55] )[55,56] )[56,57] end=58
```

## parses: tree

```
Program[0,58] sourceType="script"
  body[0]: VariableDeclaration[0,8] kind="var"
    declarations: VariableDeclarator[4,7]
      id: Identifier[4,5] name="x"
      init: Literal[6,7] value=2 raw="2"
  body[1]: WithStatement[8,57]
    object: ObjectExpression[13,34]
      properties: Property[14,33] kind="init"
        key: Identifier[14,20] name="Number"
        value: ArrowFunctionExpression[21,33] expression
          params: Identifier[21,22] name="x"
          body: BinaryExpression[24,33] operator="+"
            left: Literal[24,31] value="with:" raw="'with:'"
            right: Identifier[32,33] name="x"
    body: ExpressionStatement[35,57]
      expression: CallExpression[35,57]
        callee: MemberExpression[35,46]
          object: Identifier[35,42] name="console"
          property: Identifier[43,46] name="log"
        arguments: CallExpression[47,56]
          callee: Identifier[47,53] name="Number"
          arguments: Identifier[54,55] name="x"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (1:8)
```

## prints {"compress":{"defaults":false,"unsafe":true,"unsafe_math":true},"mangle":false,"module":false,"ecma":2020,"mode":"minify"}: code

```
var x=2;with({Number:x=>`with:`+x})console.log(Number(x));
```
