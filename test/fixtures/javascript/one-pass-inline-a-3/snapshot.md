## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] name[8,12] .[12,13] name[13,19] ([19,20] )[20,21] ;[21,22] name[23,30] .[30,31] name[31,34] ([34,35] name[35,36] </>/<=/>=[37,38] num[39,40] )[40,41] ;[41,42] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body[0]: VariableDeclaration[0,22] kind="var"
    declarations: VariableDeclarator[4,21]
      id: Identifier[4,5] name="e"
      init: CallExpression[8,21]
        callee: MemberExpression[8,19]
          object: Identifier[8,12] name="Math"
          property: Identifier[13,19] name="random"
  body[1]: ExpressionStatement[23,42]
    expression: CallExpression[23,41]
      callee: MemberExpression[23,34]
        object: Identifier[23,30] name="console"
        property: Identifier[31,34] name="log"
      arguments: BinaryExpression[35,40] operator="<"
        left: Identifier[35,36] name="e"
        right: Literal[39,40] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
var e = Math.random();
console.log(e < 1);
```

## prints {"mode":"minify"}: code

```
var e=Math.random();console.log(e<1);
```

## prints {"mode":"minify","compress":{"toplevel":true},"ecma":2020,"mangle":false}: code

```
console.log(Math.random()<1);
```

## prints {"mode":"copy"}: code

```
var e = Math.random();
console.log(e < 1);

```
