## tokenizes: tokens

```
var[0,3] name[4,7] ;[7,8] name[9,16] .[16,17] name[17,20] ([20,21] void[21,25] num[26,27] ,[27,28] num[29,30] /[31,32] num[33,34] ,[34,35] name[36,39] ,[39,40] num[41,42] /[43,44] num[45,46] *[47,48] void[49,53] num[54,55] ,[55,56] name[57,61] ([61,62] string[62,67|63,66]="NaN" )[67,68] )[68,69] ;[69,70] end=71
```

## parses: tree

```
Program[0,71] sourceType="module"
  body[0]: VariableDeclaration[0,8] kind="var"
    declarations: VariableDeclarator[4,7]
      id: Identifier[4,7] name="NaN"
  body[1]: ExpressionStatement[9,70]
    expression: CallExpression[9,69]
      callee: MemberExpression[9,20]
        object: Identifier[9,16] name="console"
        property: Identifier[17,20] name="log"
      arguments[0]: UnaryExpression[21,27] prefix operator="void"
        argument: Literal[26,27] value=0 raw="0"
      arguments[1]: BinaryExpression[29,34] operator="/"
        left: Literal[29,30] value=1 raw="1"
        right: Literal[33,34] value=0 raw="0"
      arguments[2]: Identifier[36,39] name="NaN"
      arguments[3]: BinaryExpression[41,55] operator="*"
        left: BinaryExpression[41,46] operator="/"
          left: Literal[41,42] value=1 raw="1"
          right: Literal[45,46] value=0 raw="0"
        right: UnaryExpression[49,55] prefix operator="void"
          argument: Literal[54,55] value=0 raw="0"
      arguments[4]: CallExpression[57,68]
        callee: Identifier[57,61] name="eval"
        arguments: Literal[62,67] value="NaN" raw="\"NaN\""
```

## prints {"mode":"beautify"}: code

```
var NaN;
console.log(void 0, 1 / 0, NaN, 1 / 0 * void 0, eval("NaN"));
```

## prints {"mode":"minify"}: code

```
var NaN;console.log(void 0,1/0,NaN,1/0*void 0,eval("NaN"));
```

## prints {"mode":"minify","compress":true,"mangle":true,"module":false}: code

```
var NaN;console.log(void 0,1/0,NaN,+void 0,eval("NaN"));
```

## prints {"mode":"copy"}: code

```
var NaN;
console.log(void 0, 1 / 0, NaN, 1 / 0 * void 0, eval("NaN"));

```
