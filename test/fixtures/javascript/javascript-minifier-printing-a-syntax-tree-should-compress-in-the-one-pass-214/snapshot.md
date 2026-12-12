## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] name[13,14] ([14,15] )[15,16] ;[16,17] var[17,20] name[21,32] =[32,33] string[33,56|34,55]="(?:d|ll|m|re|s|t|ve)?" ;[56,57] name[57,58] ([58,59] string[59,62|60,61]="x" +/-[62,63] name[63,74] ,[74,75] string[75,78|76,77]="y" +/-[78,79] name[79,90] ,[90,91] name[91,102] )[102,103] }[103,104] end=104
```

## parses: tree

```
Program[0,104] sourceType="module"
  body: FunctionDeclaration[0,104]
    id: Identifier[9,10] name="m"
    body: BlockStatement[12,104]
      body[0]: ExpressionStatement[13,17]
        expression: CallExpression[13,16]
          callee: Identifier[13,14] name="f"
      body[1]: VariableDeclaration[17,57] kind="var"
        declarations: VariableDeclarator[21,56]
          id: Identifier[21,32] name="contraction"
          init: Literal[33,56] value="(?:d|ll|m|re|s|t|ve)?" raw="\"(?:d|ll|m|re|s|t|ve)?\""
      body[2]: ExpressionStatement[57,103]
        expression: CallExpression[57,103]
          callee: Identifier[57,58] name="g"
          arguments[0]: BinaryExpression[59,74] operator="+"
            left: Literal[59,62] value="x" raw="\"x\""
            right: Identifier[63,74] name="contraction"
          arguments[1]: BinaryExpression[75,90] operator="+"
            left: Literal[75,78] value="y" raw="\"y\""
            right: Identifier[79,90] name="contraction"
          arguments[2]: Identifier[91,102] name="contraction"
```

## prints {"mode":"beautify"}: code

```
function m() {
  f();
  var contraction = "(?:d|ll|m|re|s|t|ve)?";
  g("x" + contraction, "y" + contraction, contraction);
}
```

## prints {"mode":"minify"}: code

```
function m(){f();var contraction="(?:d|ll|m|re|s|t|ve)?";g("x"+contraction,"y"+contraction,contraction)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function m(){f(),g("x(?:d|ll|m|re|s|t|ve)?","y(?:d|ll|m|re|s|t|ve)?","(?:d|ll|m|re|s|t|ve)?")}
```

## prints {"mode":"copy"}: code

```
function m(){f();var contraction="(?:d|ll|m|re|s|t|ve)?";g("x"+contraction,"y"+contraction,contraction)}
```
