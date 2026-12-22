## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] var[16,19] name[20,21] =[21,22] typeof[22,28] name[29,30] ==/!=/===/!==[30,33] string[33,41|34,40]="string" ?[41,42] !/~[42,43] name[43,44] :[44,45] void[45,49] num[50,51] ;[51,52] name[52,53] ([53,54] )[54,55] ;[55,56] name[56,57] .[57,58] name[58,59] =[59,60] name[60,61] ;[61,62] return[62,68] name[69,70] }[70,71] end=71
```

## parses: tree

```
Program[0,71] sourceType="module"
  body: FunctionDeclaration[0,71]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="o"
    params[1]: Identifier[13,14] name="t"
    body: BlockStatement[15,71]
      body[0]: VariableDeclaration[16,52] kind="var"
        declarations: VariableDeclarator[20,51]
          id: Identifier[20,21] name="w"
          init: ConditionalExpression[22,51]
            test: BinaryExpression[22,41] operator="==="
              left: UnaryExpression[22,30] prefix operator="typeof"
                argument: Identifier[29,30] name="o"
              right: Literal[33,41] value="string" raw="\"string\""
            consequent: UnaryExpression[42,44] prefix operator="!"
              argument: Identifier[43,44] name="o"
            alternate: UnaryExpression[45,51] prefix operator="void"
              argument: Literal[50,51] value=0 raw="0"
      body[1]: ExpressionStatement[52,56]
        expression: CallExpression[52,55]
          callee: Identifier[52,53] name="g"
      body[2]: ExpressionStatement[56,62]
        expression: AssignmentExpression[56,61] operator="="
          left: MemberExpression[56,59]
            object: Identifier[56,57] name="t"
            property: Identifier[58,59] name="w"
          right: Identifier[60,61] name="w"
      body[3]: ReturnStatement[62,70]
        argument: Identifier[69,70] name="t"
```

## prints {"mode":"beautify"}: code

```
function f(o, t) {
  var w = typeof o === "string" ? !o : void 0;
  g();
  t.w = w;
  return t;
}
```

## prints {"mode":"minify"}: code

```
function f(o,t){var w=typeof o==="string"?!o:void 0;g();t.w=w;return t}
```

## prints {"mode":"copy"}: code

```
function f(o,t){var w=typeof o==="string"?!o:void 0;g();t.w=w;return t}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(o,t){return g(),t.w="string"==typeof o?!o:void 0,t}
```
