## tokenizes: tokens

```
name[0,10] .[10,11] name[11,22] =[23,24] new[25,28] ([29,30] ([30,31] function[31,39] ([40,41] )[41,42] {[43,44] }[44,45] )[45,46] )[46,47] ([47,48] )[48,49] ;[49,50] name[51,61] .[61,62] name[62,71] =[72,73] function[74,82] ([83,84] name[84,89] ,[89,90] name[91,96] )[96,97] {[98,99] return[101,107] name[108,113] ;[113,114] }[115,116] ;[116,117] name[118,125] .[125,126] name[126,129] ([129,130] typeof[130,136] name[137,147] .[147,148] name[148,159] ,[159,160] name[161,171] .[171,172] name[172,181] ([181,182] num[182,183] ,[183,184] num[185,186] )[186,187] )[187,188] ;[188,189] end=190
```

## parses: tree

```
Program[0,190] sourceType="script"
  body[0]: ExpressionStatement[0,50]
    expression: AssignmentExpression[0,49] operator="="
      left: MemberExpression[0,22]
        object: Identifier[0,10] name="globalThis"
        property: Identifier[11,22] name="constructed"
      right: NewExpression[25,49]
        callee: FunctionExpression[31,45]
          body: BlockStatement[43,45]
  body[1]: ExpressionStatement[51,117]
    expression: AssignmentExpression[51,116] operator="="
      left: MemberExpression[51,71]
        object: Identifier[51,61] name="globalThis"
        property: Identifier[62,71] name="duplicate"
      right: FunctionExpression[74,116]
        params[0]: Identifier[84,89] name="value"
        params[1]: Identifier[91,96] name="value"
        body: BlockStatement[98,116]
          body: ReturnStatement[101,114]
            argument: Identifier[108,113] name="value"
  body[2]: ExpressionStatement[118,189]
    expression: CallExpression[118,188]
      callee: MemberExpression[118,129]
        object: Identifier[118,125] name="console"
        property: Identifier[126,129] name="log"
      arguments[0]: UnaryExpression[130,159] prefix operator="typeof"
        argument: MemberExpression[137,159]
          object: Identifier[137,147] name="globalThis"
          property: Identifier[148,159] name="constructed"
      arguments[1]: CallExpression[161,187]
        callee: MemberExpression[161,181]
          object: Identifier[161,171] name="globalThis"
          property: Identifier[172,181] name="duplicate"
        arguments[0]: Literal[182,183] value=1 raw="1"
        arguments[1]: Literal[185,186] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
throws: Argument name clash (2:40)
```

## prints {"mode":"minify","module":false,"compress":{"unsafe_arrows":true,"ecma":2015,"keep_fargs":true},"mangle":false}: code

```
globalThis.constructed=new function(){},globalThis.duplicate=function(value,value){return value},console.log(typeof globalThis.constructed,globalThis.duplicate(1,2));
```
