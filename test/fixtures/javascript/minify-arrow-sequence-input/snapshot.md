## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,21] )[21,22] {[23,24] name[26,33] .[33,34] name[34,37] ([37,38] name[38,43] )[43,44] ;[44,45] }[46,47] ([48,49] name[49,54] =>[55,57] name[58,64] ([64,65] name[65,70] +/-[71,72] num[73,74] )[74,75] )[75,76] ([76,77] ([77,78] name[78,84] ([84,85] string[85,92|86,91]="first" )[92,93] ,[93,94] num[95,96] )[96,97] )[97,98] ;[98,99] ([100,101] name[101,106] =>[107,109] name[110,116] ([116,117] name[117,122] )[122,123] )[123,124] ([124,125] ([125,126] name[126,132] ([132,133] string[133,141|134,140]="second" )[141,142] ,[142,143] name[144,150] ([150,151] string[151,158|152,157]="third" )[158,159] ,[159,160] num[161,162] )[162,163] )[163,164] ;[164,165] end=166
```

## parses: tree

```
Program[0,166] sourceType="module"
  body[0]: FunctionDeclaration[0,47]
    id: Identifier[9,15] name="effect"
    params: Identifier[16,21] name="value"
    body: BlockStatement[23,47]
      body: ExpressionStatement[26,45]
        expression: CallExpression[26,44]
          callee: MemberExpression[26,37]
            object: Identifier[26,33] name="console"
            property: Identifier[34,37] name="log"
          arguments: Identifier[38,43] name="value"
  body[1]: ExpressionStatement[48,99]
    expression: CallExpression[48,98]
      callee: ArrowFunctionExpression[49,75] expression
        params: Identifier[49,54] name="value"
        body: CallExpression[58,75]
          callee: Identifier[58,64] name="effect"
          arguments: BinaryExpression[65,74] operator="+"
            left: Identifier[65,70] name="value"
            right: Literal[73,74] value=1 raw="1"
      arguments: SequenceExpression[78,96]
        expressions[0]: CallExpression[78,93]
          callee: Identifier[78,84] name="effect"
          arguments: Literal[85,92] value="first" raw="\"first\""
        expressions[1]: Literal[95,96] value=1 raw="1"
  body[2]: ExpressionStatement[100,165]
    expression: CallExpression[100,164]
      callee: ArrowFunctionExpression[101,123] expression
        params: Identifier[101,106] name="value"
        body: CallExpression[110,123]
          callee: Identifier[110,116] name="effect"
          arguments: Identifier[117,122] name="value"
      arguments: SequenceExpression[126,162]
        expressions[0]: CallExpression[126,142]
          callee: Identifier[126,132] name="effect"
          arguments: Literal[133,141] value="second" raw="\"second\""
        expressions[1]: CallExpression[144,159]
          callee: Identifier[144,150] name="effect"
          arguments: Literal[151,158] value="third" raw="\"third\""
        expressions[2]: Literal[161,162] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
function effect(value) {
  console.log(value);
}
((value) => effect(value + 1))((effect("first"), 1));
((value) => effect(value))((effect("second"), effect("third"), 4));
```

## prints {"mode":"minify"}: code

```
function effect(value){console.log(value)}(value=>effect(value+1))((effect("first"),1));(value=>effect(value))((effect("second"),effect("third"),4));
```

## prints {"mode":"minify","compress":true,"mangle":true,"module":false}: code

```
function effect(e){console.log(e)}effect("first"),effect(2),effect("second"),effect("third"),effect(4);
```

## prints {"mode":"copy"}: code

```
function effect(value) {
	console.log(value);
}
(value => effect(value + 1))((effect("first"), 1));
(value => effect(value))((effect("second"), effect("third"), 4));

```
