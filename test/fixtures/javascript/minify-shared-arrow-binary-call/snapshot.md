## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] name[11,16] =>[17,19] name[20,25] +/-[26,27] num[28,29] ;[29,30] name[31,38] .[38,39] name[39,42] ([42,43] name[43,47] ([47,48] num[48,49] )[49,50] ,[50,51] name[52,56] ([56,57] num[57,58] )[58,59] )[59,60] ;[60,61] end=62
```

## parses: tree

```
Program[0,62] sourceType="module"
  body[0]: VariableDeclaration[0,30] kind="var"
    declarations: VariableDeclarator[4,29]
      id: Identifier[4,8] name="plus"
      init: ArrowFunctionExpression[11,29] expression
        params: Identifier[11,16] name="value"
        body: BinaryExpression[20,29] operator="+"
          left: Identifier[20,25] name="value"
          right: Literal[28,29] value=1 raw="1"
  body[1]: ExpressionStatement[31,61]
    expression: CallExpression[31,60]
      callee: MemberExpression[31,42]
        object: Identifier[31,38] name="console"
        property: Identifier[39,42] name="log"
      arguments[0]: CallExpression[43,50]
        callee: Identifier[43,47] name="plus"
        arguments: Literal[48,49] value=2 raw="2"
      arguments[1]: CallExpression[52,59]
        callee: Identifier[52,56] name="plus"
        arguments: Literal[57,58] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
var plus = (value) => value + 1;
console.log(plus(2), plus(2));
```

## prints {"mode":"minify"}: code

```
var plus=value=>value+1;console.log(plus(2),plus(2));
```

## prints {"mode":"minify","compress":{"toplevel":true}}: code

```
console.log(3,3);
```

## prints {"mode":"copy"}: code

```
var plus = value => value + 1;
console.log(plus(2), plus(2));

```
