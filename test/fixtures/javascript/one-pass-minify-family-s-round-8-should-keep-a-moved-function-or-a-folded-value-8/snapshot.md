## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] var[16,19] name[20,21] =[21,22] name[22,23] +/-[23,24] name[24,25] ;[25,26] return[26,32] name[33,34] =[34,35] [[35,36] name[36,37] ][37,38] [[38,39] num[39,40] ][40,41] }[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: FunctionDeclaration[0,42]
    id: Identifier[9,10] name="g"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="b"
    body: BlockStatement[15,42]
      body[0]: VariableDeclaration[16,26] kind="var"
        declarations: VariableDeclarator[20,25]
          id: Identifier[20,21] name="r"
          init: BinaryExpression[22,25] operator="+"
            left: Identifier[22,23] name="a"
            right: Identifier[24,25] name="b"
      body[1]: ReturnStatement[26,41]
        argument: AssignmentExpression[33,41] operator="="
          left: Identifier[33,34] name="x"
          right: MemberExpression[35,41] computed
            object: ArrayExpression[35,38]
              elements: Identifier[36,37] name="r"
            property: Literal[39,40] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function g(a, b) {
  var r = a + b;
  return x = [r][0];
}
```

## prints {"mode":"minify"}: code

```
function g(a,b){var r=a+b;return x=[r][0]}
```

## prints {"mode":"copy"}: code

```
function g(a,b){var r=a+b;return x=[r][0]}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function g(a,b){return x=a+b}
```
