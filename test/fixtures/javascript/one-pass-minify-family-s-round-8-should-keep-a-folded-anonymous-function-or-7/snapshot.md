## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] name[16,17] ?[17,18] name[18,19] .[19,20] name[20,21] =[21,22] function[22,30] ([30,31] )[31,32] {[32,33] }[33,34] :[34,35] name[35,36] .[36,37] name[37,38] =[38,39] num[39,40] }[40,41] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: FunctionDeclaration[0,41]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="y"
    params[1]: Identifier[13,14] name="o"
    body: BlockStatement[15,41]
      body: ExpressionStatement[16,40]
        expression: ConditionalExpression[16,40]
          test: Identifier[16,17] name="y"
          consequent: AssignmentExpression[18,34] operator="="
            left: MemberExpression[18,21]
              object: Identifier[18,19] name="o"
              property: Identifier[20,21] name="p"
            right: FunctionExpression[22,34]
              body: BlockStatement[32,34]
          alternate: AssignmentExpression[35,40] operator="="
            left: MemberExpression[35,38]
              object: Identifier[35,36] name="o"
              property: Identifier[37,38] name="p"
            right: Literal[39,40] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function f(y, o) {
  y ? o.p = function () {} : o.p = 2;
}
```

## prints {"mode":"minify"}: code

```
function f(y,o){y?o.p=function(){}:o.p=2}
```

## prints {"mode":"copy"}: code

```
function f(y,o){y?o.p=function(){}:o.p=2}
```

## prints {"mode":"minify","compress":{"keepFnames":true,"keepClassnames":true},"mangle":false}: code

```
function f(y,o){o.p=y?function(){}:2}
```
